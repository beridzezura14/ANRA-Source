import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { button_list, shadow_list, text_list } from "../../sorces";
import { toast } from "react-hot-toast";

function Allcodes() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("button");

  const navigationList = [
    { types: "buttons", move: "button" },
    { types: "shadows", move: "shadow" },
    { types: "text", move: "text" },

  ];

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 100;
      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="max-w-[90%] m-auto py-20">
      <div className="flex gap-16 md:flex-col md:gap-2 py-5 w-[100px] md:fixed md:border-r-2 md:border-[#2B384C]">
        {navigationList.map((item, i) => (
          <button
            key={i}
            className={`w-[20px] pr-5 py-2 border-b-2 ${
              activeSection === item.move
                ? "border-[#FF6F61]"
                : "border-[#2B384C] text-[#2B384C]"
            }`}
            onClick={() => scrollToSection(item.move)}
          >
            {item.types}
          </button>
        ))}
      </div>

      <div className="md:ml-40">
        <div id="button">
          <h2 className="text-3xl text-[#2B384C] font-Hubot pb-2 border-b-2">
            Button Codes
          </h2>
          {button_list.length === 0 ? (
            <div className="text-center text-gray-500 py-10 text-lg">
              No button codes yet. Will be added later.
            </div>
          ) : (
            <div className="relative grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4 pt-6">
              {button_list.map((item) => (
                <div
                  key={item.id}
                  className="border-2 rounded-lg p-5 h-[200px] w-full flex justify-center items-center cursor-pointer hover:shadow-lg transition"
                  onClick={() => navigate(`/code/${item.id}`)}
                >
                  <video
                    src={item.vid}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="max-w-full max-h-full"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
        <div id="shadow">
          <h2 className="text-3xl text-[#2B384C] font-Hubot mt-8 pb-2 border-b-2">
            Shadow Codes
          </h2>
          {shadow_list.length === 0 ? (
            <div className="text-center text-gray-500 py-10 text-lg">
              No shadow codes yet. Will be added later.
            </div>
          ) : (
            <div className="relative grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-11 pt-6">
              {shadow_list.map((item) => (
                <div
                  key={item.id}
                  style={{ boxShadow: item.css }}
                  className="rounded-lg p-5 h-[200px] w-full flex justify-center items-center cursor-pointer transition"
                  onClick={() => {
                    navigator.clipboard.writeText(item.copy);
                    toast.success("Copied!");
                  }}
                >
                  {item.text}
                </div>
              ))}
            </div>
          )}
        </div>
        <div id="text">
          <h2 className="text-3xl text-[#2B384C] font-Hubot mt-8 pb-2 border-b-2">
            Text Codes
          </h2>

          {text_list.length === 0 ? (
            <div className="text-center text-gray-500 py-10 text-lg">
              No button codes yet. Will be added later.
            </div>
          ) : (
            <div className="relative grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] lg:grid-cols-[repeat(auto-fit,minmax(350px,1fr))]  gap-4 pt-6">
              {text_list.map((item) => (
                <div
                  key={item.id}
                  className="border-2 rounded-lg p-5 h-full w-full flex justify-center items-center cursor-pointer hover:shadow-lg transition"
                  onClick={() => navigate(`/code/${item.id}`)}
                >
                  <img src={item.img} className="h-full w-full" alt="" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Allcodes;
