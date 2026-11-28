import { HighlightLink } from "@/components/highlight-link"
import { CopyIcon } from "@/components/copy-icon"

export default function AboutPage() {
  return (
    <div className="py-4">
      {/* Intro */}
      <p className="text-foreground/80 mb-4">
        {"software engineer and computer science student at "}
        <HighlightLink
          text="the University of Waterloo."
          href="https://uwaterloo.ca"
          icon="https://uwaterloo.ca/favicon.ico"
        />
      </p>

      {/* Currently */}
      <p className="font-medium text-foreground mb-2 mt-4">{"currently:"}</p>

      <ul className="text-foreground/80">
        <li className="flex items-baseline gap-2 my-1">
          <span className="text-foreground/40">•</span>
          <span>
            {"research engineer at "}
            <HighlightLink
              text="WAT.ai"
              href="https://watai.ca/"
              icon="/images/watai.png"
            />
            {", working on ml for adaptive-compute inference"}
          </span>
        </li>
      </ul>

      {/* Previously */}
      <p className="font-medium text-foreground mb-2 mt-4">{"previously:"}</p>

      <ul className="text-foreground/80">
      <li className="flex items-baseline gap-2 my-1">
          <span className="text-foreground/40">•</span>
          <span>
            {"won 9x hackathons"}
          </span>
        </li>

        <li className="flex items-baseline gap-2 my-1">
          <span className="text-foreground/40">•</span>
          <span>
            {"built a "}
            <HighlightLink
              text="CPU in Figma"
              href="https://x.com/ericzxchen/status/2115453785120321879"
              icon="https://static.figma.com/app/icon/1/favicon.png"
            />
            {" to run Figma in Figma (220k+ views)"}
          </span>
        </li>

        <li className="flex items-baseline gap-2 my-1">
          <span className="text-foreground/40">•</span>
          <span>
            {"engineering at "}
            <HighlightLink
              text="Lunon"
              href="https://lunon.ai/"
              icon="/images/lunon.png"
            />
          </span>
        </li>

        <li className="flex items-baseline gap-2 my-1">
          <span className="text-foreground/40">•</span>
          <span>
            {"engineering at "}
            <HighlightLink
              text="Magic Hour"
              href="https://magichour.ai"
              icon="https://magichour.ai/favicon.ico"
            />
            {" (YC W24)"}
          </span>
        </li>

        <li className="flex items-baseline gap-2 my-1">
            <span className="text-foreground/40">•</span>
            <span>
              {"research at "}
              <HighlightLink
                text="the University of Toronto's"
                href="https://flight.utias.utoronto.ca/"
                icon="https://utoronto.ca/favicon.ico"
                iconClassName="scale-110"
              />
              {" Flight Systems and Control lab"}
            </span>
          </li>
      </ul>

      {/* Otherwise */}
      <p className="font-medium text-foreground mb-2 mt-4">{"otherwise:"}</p>

      <ul className="text-foreground/80">

        <li className="flex items-baseline gap-2 my-1">
          <span className="text-foreground/40">•</span>
          <span>
            {"i've been a competitive "}

            <HighlightLink text="speedcuber" href="https://en.wikipedia.org/wiki/Speedcubing" />

            {" since 2018, with a 4.06s pb"}
          </span>
        </li>

        <li className="flex items-baseline gap-2 my-1">
          <span className="text-foreground/40">•</span>
          <span>
            {"i view myself as extremely ambitious, curious, and self-directed"}
          </span>
        </li>

        <li className="flex items-baseline gap-2 my-1">
          <span className="text-foreground/40">•</span>
          <span>
            {"broadly interested in ai alignment, ml, and inference, and the purpose of humans in the future of computing"}
          </span>
        </li>

        <li className="flex items-baseline gap-2 my-1">
          <span className="text-foreground/40">•</span>
          <span>
            {"i'm open for internship engineering roles, feel free to reach out at eric.chen4 [at] uwaterloo [dot] ca "}
            <CopyIcon text="eric.chen4@uwaterloo.ca" />
          </span>
        </li>
      </ul>

      <br></br>
      <hr></hr>
    </div>
  )
}