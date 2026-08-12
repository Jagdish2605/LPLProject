import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function InPageNavigation({ teams, children }) {
  console.log(children);
  console.log(teams);

  const [index, setIndex] = useState(1);

  let tabLineRef = useRef();
  let btnRef = useRef();

  function toggleBtn(btn, i) {
    let { offsetWidth, offsetLeft } = btn;

    if (tabLineRef.current) {
      tabLineRef.current.style.width = offsetWidth + "px";
      tabLineRef.current.style.left = offsetLeft + "px";
    }

    setIndex(i);
  }

  useEffect(() => {
    if (btnRef.current) {
      toggleBtn(btnRef.current, 0);
    }
  }, []);

  return (
    <>
      {/* Navigation */}
      <div className="w-full bg-[#1f1f1f] flex justify-center overflow-hidden">
        <div className="relative flex w-full sm:w-fit">
          {teams.length > 2
            ? teams.map(({ path, title }, i) => (
                <Link
                  to={path}
                  ref={i === 0 ? btnRef : null}
                  key={i}
                  className={`
                                    flex-1
                                    sm:w-[250px]
                                    h-[44px]
                                    sm:h-[48px]
                                    flex
                                    items-center
                                    justify-center
                                    px-2
                                    sm:px-4
                                    text-[11px]
                                    sm:text-[14px]
                                    font-medium
                                    tracking-wide
                                    transition-all
                                    duration-200
                                    border-b-2
                                    cursor-pointer
                                    select-none
                                    whitespace-nowrap
                                    ${
                                      index === i
                                        ? "text-white border-white bg-[#242424]"
                                        : "text-gray-400 border-transparent hover:text-white hover:bg-[#292929]"
                                    }
                                `}
                  onClick={(e) => toggleBtn(e.currentTarget, i)}
                >
                  {title}
                </Link>
              ))
            : teams.map((data, i) => (
                <button
                  ref={i === 0 ? btnRef : null}
                  key={i}
                  className={`
                                    flex-1
                                    sm:w-[250px]
                                    h-[44px]
                                    sm:h-[48px]
                                    flex
                                    items-center
                                    justify-center
                                    px-2
                                    sm:px-4
                                    text-[11px]
                                    sm:text-[14px]
                                    font-medium
                                    tracking-wide
                                    transition-all
                                    duration-200
                                    border-b-2
                                    cursor-pointer
                                    select-none
                                    truncate
                                    ${
                                      index === i
                                        ? "text-white border-white bg-[#242424]"
                                        : "text-gray-400 border-transparent hover:text-white hover:bg-[#292929]"
                                    }
                                `}
                  onClick={(e) => toggleBtn(e.currentTarget, i)}
                >
                  {data}
                </button>
              ))}

          {/* Bottom line */}
          <div
            ref={tabLineRef}
            className="absolute bottom-0 left-0 w-full h-px bg-[#3a3a3a] pointer-events-none"
          />
        </div>
      </div>

      {/* Child content */}
      {teams.length > 2 ? "" : children[index]}
    </>
  );
}

export default InPageNavigation;