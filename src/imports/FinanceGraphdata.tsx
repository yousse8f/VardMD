import imgImage from "figma:asset/e76d8af5c020bd7bca9e4597ffa165fbb39226c8.png";

function Graph() {
  return (
    <div className="absolute contents left-[775px] top-[393px]" data-name="Graph">
      <a className="absolute cursor-pointer flex flex-col font-['Poppins:SemiBold',_sans-serif] h-[367px] justify-center leading-[normal] left-[960.5px] not-italic text-[31.012px] text-center top-[576.5px] tracking-[1.5506px] translate-x-[-50%] translate-y-[-50%] w-[371px]" href="https://urvikdesign.gumroad.com/l/modern-ui-timeline-inforaphic">
        <p className="[text-underline-position:from-font] decoration-solid mb-0 underline whitespace-pre-wrap"> </p>
        <p className="[text-underline-position:from-font] decoration-solid mb-0 underline whitespace-pre-wrap"> </p>
        <p className="[text-underline-position:from-font] decoration-solid mb-0 underline whitespace-pre-wrap"> </p>
        <p className="[text-underline-position:from-font] decoration-solid mb-0 underline whitespace-pre-wrap"> </p>
        <p className="[text-underline-position:from-font] decoration-solid mb-0 underline whitespace-pre-wrap"> </p>
        <p className="[text-underline-position:from-font] decoration-solid mb-0 underline whitespace-pre-wrap"> </p>
        <p className="[text-underline-position:from-font] decoration-solid">&nbsp;</p>
      </a>
    </div>
  );
}

function Element() {
  return (
    <div className="absolute contents left-[775px] top-[393px]" data-name="Element">
      <Graph />
    </div>
  );
}

export default function FinanceGraphdata() {
  return (
    <div className="bg-[#1a2e35] relative size-full" data-name="Finance Graphdata">
      <div className="absolute h-[1081px] left-[calc(50%+0.487px)] top-[calc(50%-0.5px)] translate-x-[-50%] translate-y-[-50%] w-[1921px]" data-name="image">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage} />
      </div>
      <Element />
    </div>
  );
}