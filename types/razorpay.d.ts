declare module 'razorpay' {
  class Razorpay {
    constructor(options: any);
    open(): void;
    close(): void; // Add the missing `close` method
    on(event: string, callback: (response: any) => void): void;
  }

  export = Razorpay;
}
