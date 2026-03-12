import { useState } from "react";
import axios from "axios";

function AIContentGenerator() {

  const [keyword, setKeyword] = useState("");
  const [type, setType] = useState("blog");
  const [result, setResult] = useState("");

  const generateContent = async () => {

    const res = await axios.post("http://localhost:5000/api/ai/generate", {
      keyword,
      type
    });

    setResult(res.data.result);
  };

  return (
    <div className="container">

      <h2>AI SEO Content Generator</h2>

      <input
        type="text"
        placeholder="Enter keyword"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <select value={type} onChange={(e) => setType(e.target.value)}>

        <option value="blog">Blog Generator</option>
        <option value="keywords">Keyword Generator</option>
        <option value="meta">Meta Tags</option>
        <option value="rewrite">Rewrite Content</option>

      </select>

      <button onClick={generateContent}>Generate</button>

      <div className="result">
        <pre>{result}</pre>
      </div>

    </div>
  );
}

export default AIContentGenerator;