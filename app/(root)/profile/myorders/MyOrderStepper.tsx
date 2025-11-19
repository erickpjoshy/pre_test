import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
} from '@/components/ui/stepper';

const steps = [
  {
    step: 1,
    title: 'Order Placed',
  },
  {
    step: 2,
    title: 'Order Confirmed',
  },
  {
    step: 3,
    title: 'In Transit',
  },
  {
    step: 4,
    title: 'Delivered',
  },
];

// Define the possible order statuses
type OrderStatus =
  | 'Order Placed'
  | 'Order Confirmed'
  | 'In Transit'
  | 'Delivered';
// Define the props for the component
interface MyOrderStepperProps {
  orderStatus: OrderStatus;
}

export default function MyOrderStepper({ orderStatus }: MyOrderStepperProps) {
  const currentStep = steps.find(step => step.title === orderStatus)?.step || 1;
  return (
    <div className="space-y-8 text-center">
      <Stepper defaultValue={currentStep}>
        {steps.map(({ step, title }) => (
          <StepperItem
            key={step}
            step={step}
            className="relative flex-1 !flex-col"
          >
            <div className="inline-flex items-center disabled:pointer-events-none disabled:opacity-50 flex-col gap-3">
              <StepperIndicator />
              <div className="space-y-0.5 px-2 ">
                <StepperTitle className="text-primary font-semibold text-xs sm:text-sm">
                  {title}
                </StepperTitle>
              </div>
            </div>
            {step < steps.length && (
              <StepperSeparator className="absolute inset-x-0 left-[calc(50%+1.5rem+0.125rem)] top-3 -order-1 m-0 -translate-y-1/2 group-data-[orientation=horizontal]/stepper:w-[calc(100%-3rem-0.25rem)] group-data-[orientation=horizontal]/stepper:flex-none" />
            )}
          </StepperItem>
        ))}
      </Stepper>
    </div>
  );
}
