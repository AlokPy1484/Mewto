import CardSwap, { Card } from "@/components/CardSwap";
import { Safari } from "@/components/ui/safari";


export default function CardSwapCard() {

    return (

        <div className="relative top-130">
            <CardSwap
                cardDistance={60}
                verticalDistance={70}
                delay={5000}
                pauseOnHover={false}
            >
                <Card>
                    <p>    <div className="w-[1203px]">
                        <Safari url="magicui.design" />
                    </div></p>
                </Card>
                <Card>
                    <h3>Card 2</h3>
                    <p>Your content here</p>
                </Card>
                <Card>
                    <h3>Card 3</h3>
                    <p>Your content here</p>
                </Card>
            </CardSwap>
        </div>
    )
}