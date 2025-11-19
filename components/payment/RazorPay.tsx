import { toast } from 'sonner';

interface UserDetails {
  name: string;
  phone: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayResponse) => void;
  modal: {
    ondismiss: () => void;
    escape: boolean;
    backdropClose: boolean;
  };
  prefill: {
    name: string;
    contact: string;
  };
  theme: {
    color: string;
  };
}

interface RazorpayResponse {
  razorpay_payment_id: string;
  [key: string]: any; // Allow additional properties
}

interface PaymentData {
  amount: number;
  order_id: string[];
}

interface AgentPaymentResponse {
  order: {
    id: string;
    amount: number;
  };
}

// Function to load Razorpay script dynamically
const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise(resolve => {
    // Check if script already exists
    if (
      document.querySelector(
        'script[src*="checkout.razorpay.com/v1/checkout.js"]'
      )
    ) {
      if ((window as any).Razorpay) {
        resolve(true);
      } else {
        // Script exists but Razorpay not loaded yet
        setTimeout(() => {
          resolve(!!(window as any).Razorpay);
        }, 500);
      }
      return;
    }

    // Create new script element
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      // Give a little time for the script to initialize
      setTimeout(() => {
        resolve(!!(window as any).Razorpay);
      }, 300);
    };
    script.onerror = () => {
      console.error('Failed to load Razorpay script');
      resolve(false);
    };

    // Add to document
    document.body.appendChild(script);
  });
};

const agentPayment = async (
  data: PaymentData
): Promise<AgentPaymentResponse> => {
  return {
    order: {
      id: data.order_id[0], // Assuming order_id is an array with one element
      amount: data.amount,
    },
  };
};

// const updateBookingStatus = async (
//   razorpay_order_id: string,
//   status: string
// ): Promise<void> => {
//   try {
//     if (status === 'Paid') {
//       useUpdateBookingStatus(razorpay_order_id);
//     }

//     // Assuming the API returns a success status code and data in the response
//   } catch (error) {
//     console.error(
//       `Error updating booking status for booking ID ${razorpay_order_id}:`,
//       error
//     );
//     throw new Error(
//       `Failed to update booking status: ${
//         error instanceof Error ? error.message : 'Unknown error'
//       }`
//     );
//   }
// };

const handlePay = async (
  amount: number,
  razorpay_order_id: string,
  setModal2Open: (isOpen: boolean) => void,
  userDetails: UserDetails,
  onPaymentSuccess: (razorpay_order_id: string) => void // Add this parameter
): Promise<void> => {
  let razorpayInstance: any = null;

  // First, let's make sure the Razorpay script is loaded
  const isScriptLoaded = await loadRazorpayScript();
  if (!isScriptLoaded) {
    toast.error(
      'Could not load payment gateway. Please refresh and try again.'
    );
    return;
  }

  const cleanupAndNavigate = async (
    status: 'Paid' | 'Cancelled'
  ): Promise<void> => {
    try {
      console.log('Cleaning up payment gateway...');

      // Force close the Razorpay modal if it exists
      if (razorpayInstance) {
        razorpayInstance.close();
        razorpayInstance = null; // Clear the instance
      }

      if (status === 'Paid') {
        // ----------old-code-------------
        // await updateBookingStatus(razorpay_order_id, status);
        // ---------------
        // Call the callback function passed from CheckOutPage
        onPaymentSuccess(razorpay_order_id);
        setModal2Open(true);
      } else if (status === 'Cancelled') {
        toast.error('Payment cancelled. Please try again.');
      }
    } catch (error) {
      console.error('Error in cleanup:', error);
      if (razorpayInstance) {
        razorpayInstance.close();
        razorpayInstance = null;
      }
      toast.error('Payment failed. Please try again.');
    }
  };

  const handlePaymentFailure = async (error: any = null): Promise<void> => {
    // if (error) {
    //   console.error('Payment failed:', error);
    // }
    // Ensure we close the gateway before updating status and navigating
    if (razorpayInstance) {
      razorpayInstance.close();
    }
    await cleanupAndNavigate('Cancelled');
  };

  const handlePaymentSuccess = async (
    response: RazorpayResponse
  ): Promise<void> => {
    try {
      if (response.razorpay_payment_id) {
        console.log('Payment success');
        await cleanupAndNavigate('Paid');
      } else {
        await handlePaymentFailure();
      }
    } catch (error) {
      console.error('Error handling payment success:', error);
      await handlePaymentFailure(error);
    }
  };

  const initPayment = (data: { id: string }): void => {
    // Get the Razorpay key explicitly
    const razorpayKeyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID as string; // Using the key directly since it works
    const options: RazorpayOptions = {
      key: razorpayKeyId,
      amount: amount * 100,
      currency: 'INR',
      name: 'PREAMBLE',
      description: 'PREAMBLE',
      order_id: data.id,
      handler: handlePaymentSuccess,
      modal: {
        ondismiss: async function () {
          console.log('Payment modal dismissed');
          await handlePaymentFailure('Payment cancelled by user'); // Explicitly mark as cancelled
        },
        escape: false,
        backdropClose: false,
      },
      prefill: {
        name: userDetails?.name || '',
        contact: userDetails?.phone || '',
      },
      theme: {
        color: '#00B5AD',
      },
    };

    try {
      // Check again that Razorpay is loaded (for safety)
      if (!(window as any).Razorpay) {
        console.error('Razorpay is not loaded in the window object');
        toast.error('Payment gateway not loaded. Please refresh the page.');
        return;
      }

      // Use window.Razorpay directly
      razorpayInstance = new (window as any).Razorpay(options);

      // Enhanced error handling for payment failure
      razorpayInstance.on('payment.failed', async (response: any) => {
        console.log('Payment failed event triggered', response.error);
        // Explicitly close the gateway first
        razorpayInstance?.close();
        // Then handle the failure
        await handlePaymentFailure(response.error);
      });

      razorpayInstance.open();
    } catch (error) {
      console.error('Error creating Razorpay instance:', error);
      handlePaymentFailure(error);
    }
  };

  try {
    const sendData: PaymentData = {
      amount,
      order_id: [razorpay_order_id],
    };
    const res = await agentPayment(sendData);
    console.log(res, 'res');

    initPayment(res.order);
  } catch (error) {
    console.error('Error initiating payment:', error);
    await handlePaymentFailure(error);
  }
};

export { handlePay };
