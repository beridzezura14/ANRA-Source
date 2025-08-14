import { useParams, Link } from "react-router-dom";
import { button_list, text_list } from "../sorces";
import Header from "./components/Header";
import toast from "react-hot-toast";
import CodeBlock from "./components/CodeBlock";

export default function CodePage() {
  const { id } = useParams();
const item = button_list.find(c => c.id === parseInt(id)) 
          || text_list.find(c => c.id === parseInt(id));

if (!item) return <div>Code not found</div>;



  if (!item) return <div>Code not found</div>;

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => toast.success("Copied!"))
      .catch(() => toast.error("Failed to copy"));
  }

  return (
    <>  
      <Header />
      <div className="max-w-4xl m-auto pt-[100px] p-5">

        <div>
          {item.vid ? (
            <video
              src={item.vid}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="max-w-full max-h-full rounded"
            />
          ) : item.img ? (
            <img
              src={item.img}
              alt="Preview"
              className="max-w-full max-h-full rounded"
            />
          ) : (
            <div className="text-center text-gray-500 py-10">
              No preview available.
            </div>
          )}
        </div>

        <div className="flex justify-between items-center my-5">
          <h1 className="text-2xl text-[#2B384C] font-bold mb-4">Code Preview</h1>
          <Link to="/"><button className="bg-[#2B384C] text-white px-5 py-2">Go Back</button></Link>
        </div>
        
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <h2 className="font-semibold">HTML</h2>
            <button 
              onClick={() => handleCopy(item.html)} 
              className="text-sm bg-[#2B384C] text-white px-2 py-1 rounded"
            >
              Copy
            </button>
          </div>
          <CodeBlock code={item.html} language="html" /> 
        </div>
          
        {/* CSS Code */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <h2 className="font-semibold">CSS</h2>
            <button 
              onClick={() => handleCopy(item.css)} 
              className="text-sm bg-[#2B384C] text-white px-2 py-1 rounded"
            >
              Copy
            </button>
          </div>
          <CodeBlock code={item.css} language="css" />
        </div>
      </div>
    </>
  );
}
