import { useEffect } from "react";
import Prism from "prismjs";
import "prismjs/themes/prism-okaidia.css";


function CodeBlock({ code, language }) {
  useEffect(() => {
    Prism.highlightAll();
  }, []);

  return (
    <pre className={`language-${language} rounded-lg overflow-auto`}>
      <code className={`language-${language}`}>{code}</code>
    </pre>
  );
}

export default CodeBlock;
