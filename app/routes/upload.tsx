import { type FormEvent, useState } from "react";
import Navbar from "~/components/Navbar";
import FileUploader from "~/components/FileUploader";
import { usePuterStore } from "~/lib/puter";
import { useNavigate } from "react-router";
import { convertPdfToImage } from "~/lib/pdf2img";
import { generateUUID } from "~/lib/utils";
import { prepareInstructions } from "../../constants";

const Upload = () => {
  const { auth, isLoading, fs, ai, kv } = usePuterStore();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusText, setStatusText] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const handleFileSelect = (file: File | null) => setFile(file);

  const handleAnalyze = async ({
    companyName,
    jobTitle,
    jobDescription,
    file,
  }: {
    companyName: string;
    jobTitle: string;
    jobDescription: string;
    file: File;
  }) => {
    setIsProcessing(true);

    setStatusText("Uploading the file...");
    const uploadedFile = await fs.upload([file]);
    if (!uploadedFile) return setStatusText("Error: Failed to upload file");

    setStatusText("Converting to image...");
    const imageFile = await convertPdfToImage(file);
    if (!imageFile.file) return setStatusText("Error: Failed to convert PDF to image");

    setStatusText("Uploading the image...");
    const uploadedImage = await fs.upload([imageFile.file]);
    if (!uploadedImage) return setStatusText("Error: Failed to upload image");

    setStatusText("Preparing data...");
    const uuid = generateUUID();
    const data = {
      id: uuid,
      resumePath: uploadedFile.path,
      imagePath: uploadedImage.path,
      companyName,
      jobTitle,
      jobDescription,
      feedback: "",
    };
    await kv.set(`resume:${uuid}`, JSON.stringify(data));

    setStatusText("Analyzing...");

    const feedback = await ai.feedback(
      uploadedFile.path,
      prepareInstructions({ jobTitle, jobDescription })
    );
    if (!feedback) return setStatusText("Error: Failed to analyze resume");

    const feedbackText =
      typeof feedback.message.content === "string"
        ? feedback.message.content
        : feedback.message.content[0].text;

    data.feedback = JSON.parse(feedbackText);
    await kv.set(`resume:${uuid}`, JSON.stringify(data));
    setStatusText("Analysis complete, redirecting...");
    navigate(`/resume/${uuid}`);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget.closest("form");
    if (!form) return;
    const formData = new FormData(form);

    const companyName = (formData.get("company-name") || "").toString();
    const jobTitle = (formData.get("job-title") || "").toString();
    const jobDescription = (formData.get("job-description") || "").toString();

    if (!file) return;
    handleAnalyze({ companyName, jobTitle, jobDescription, file });
  };

  // shared input styling for alignment
  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.03)",
    color: "#E8EAF6",
    borderRadius: 10,
    outline: "none",
    boxSizing: "border-box",
  };

  const textareaStyle: React.CSSProperties = {
    ...inputStyle,
    minHeight: 120,
    resize: "vertical" as const,
  };

  return (
    <main
      className="bg-[url('/images/bg-main.jpeg')] bg-cover"
      style={{
        backgroundColor: "#0B0E2A",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      <section className="main-section" style={{ paddingTop: 40 }}>
        <div
          className="page-heading py-16"
          style={{ maxWidth: 900, margin: "0 auto", width: "100%", textAlign: "center" }}
        >
          {/* 🔥 Gradient Hero Title (just like the home page) */}
          <h1
            style={{
              fontSize: "3.5rem",
              fontWeight: 800,
              lineHeight: 1.1,
              background: "linear-gradient(90deg, #9B5CF6 0%, #FF6AC1 50%, #FFB86C 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.5px",
            }}
          >
            Level Up Your Resume with Intelligent Feedback
          </h1>

          {isProcessing ? (
            <>
              <h2
                style={{
                  color: "#A6ACD9",
                  fontSize: "1.2rem",
                  marginTop: "1.2rem",
                  fontWeight: 400,
                }}
              >
                {statusText}
              </h2>
              <img
                src="/images/resume-scan.gif"
                className="w-full max-w-[400px] mx-auto mt-8"
                alt="Analyzing Resume"
              />
            </>
          ) : (
            <>
              <h2
                style={{
                  color: "#A6ACD9",
                  fontSize: "1.15rem",
                  marginTop: 12,
                  marginBottom: 28,
                  fontWeight: 400,
                }}
              >
                Get your resume analyzed for ATS compatibility and improvement tips
              </h2>

              <form
                id="upload-form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 mt-8"
                style={{
                  width: "100%",
                  maxWidth: 600,
                  margin: "0 auto",
                  padding: "28px 32px",
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  borderRadius: 12,
                  boxShadow: "0 0 25px rgba(192,86,255,0.08)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <div className="form-div" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <label htmlFor="company-name" style={{ color: "#A6ACD9", fontSize: 14 }}>
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company-name"
                    placeholder="Company Name"
                    id="company-name"
                    style={inputStyle}
                  />
                </div>

                <div className="form-div" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <label htmlFor="job-title" style={{ color: "#A6ACD9", fontSize: 14 }}>
                    Job Title
                  </label>
                  <input type="text" name="job-title" placeholder="Job Title" id="job-title" style={inputStyle} />
                </div>

                <div className="form-div" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <label htmlFor="job-description" style={{ color: "#A6ACD9", fontSize: 14 }}>
                    Job Description
                  </label>
                  <textarea
                    rows={5}
                    name="job-description"
                    placeholder="Job Description"
                    id="job-description"
                    style={textareaStyle}
                  />
                </div>

                <div className="form-div" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <label htmlFor="uploader" style={{ color: "#A6ACD9", fontSize: 14 }}>
                    Upload Resume
                  </label>
                  <FileUploader onFileSelect={handleFileSelect} />
                </div>

                <button
                  className="primary-button"
                  type="submit"
                  style={{
                    backgroundImage: "linear-gradient(90deg, #9B5CF6, #FF6AC1, #FFB86C)",
                    color: "#FFF",
                    fontWeight: 700,
                    borderRadius: 8,
                    padding: "12px 14px",
                    border: "1px solid rgba(255,255,255,0.06)",
                    boxShadow: "0 6px 20px rgba(192,86,255,0.2)",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      "0 8px 30px rgba(192,86,255,0.3)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      "0 6px 20px rgba(192,86,255,0.2)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  }}
                >
                  Analyze Resume
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  );
};

export default Upload;
