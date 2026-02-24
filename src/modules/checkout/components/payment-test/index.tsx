import { Badge } from "@medusajs/ui"

const PaymentTest = ({ className }: { className?: string }) => {
  return (
    <Badge color="blue" className={className}>
      <span className="font-semibold">Payment</span>Powered by Razorpay
    </Badge>
  )
}

export default PaymentTest
