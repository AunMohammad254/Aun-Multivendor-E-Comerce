import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import ElectricBorder from "@/components/ElectricBorder";

export default function Home() {
  return (
    <div className="flex flex-col gap-4 p-4 bg-cyan-50 min-h-screen">
      <div>
        <Button variant="elevated" size="lg">
          Button
        </Button>
      </div>
      <div>
        <Input type="text" placeholder="Type here" />
      </div>
      <div>
        <Progress value={60} />
      </div>
      <div>
        <Textarea
          name="description"
          id="description"
          placeholder="Enter description here"
        ></Textarea>
      </div>
      <div>
        <Checkbox/>
      </div>
      <div className="flex flex-wrap gap-4">
        <ElectricBorder
          color="#7df9ff"
          speed={1}
          chaos={0.12}
          style={{ borderRadius: 16, margin: "20px 20px" }}
        >
          <div>
            <p style={{ margin: "6px 10px 10px", opacity: 0.8 }}>
              The best Tshirt in this Market.
            </p>
          </div>
        </ElectricBorder>
        <ElectricBorder
          color="#7df9ff"
          speed={1}
          chaos={0.12}
          style={{ borderRadius: 16, margin: "20px 20px" }}
        >
          <div>
            <p style={{ margin: "6px 10px 10px", opacity: 0.8 }}>
              A glowing, animated border wrapper with neon glowing effect.
            </p>
          </div>
        </ElectricBorder>
      </div>
    </div>
  );
}
