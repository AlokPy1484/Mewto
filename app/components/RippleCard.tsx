import { Ripple } from "@/components/ui/ripple";


export function RippleDemo() {
    return (
        <div className="top-[-75] dark relative flex h-[500px] w-full flex-col items-center justify-center overflow-hidden rounded-lg border-none bg-transparent">
            <p className="z-10 text-center text-5xl font-medium tracking-tighter whitespace-pre-wrap text-white">
                Delivering results for 100+ happy clients
            </p>
            <Ripple mainCircleSize={150} />
        </div>
    )
}
