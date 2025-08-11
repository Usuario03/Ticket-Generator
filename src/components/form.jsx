import { useState } from "react";
import { FormTicket } from "./form-ticket.jsx";

export const Form = ({ onTicketGenerated }) => {
  const [fileName, setFileName] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    github: ""
  });
  const [showTicket, setShowTicket] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowTicket(true);
    onTicketGenerated?.(formData.fullName, formData.email); // Avisamos al padre que el ticket fue generado
  };

  return (
    <>
      {!showTicket ? (
        <form
          onSubmit={handleSubmit}
          className="mt-10 w-full max-w-md mx-auto px-4 sm:px-6 md:px-8 p-6 space-y-5"
        >
          {/* Upload */}
          <h2 className="text-lg sm:text-xl text-white mb-2 text-center sm:text-left">
            Upload Avatar
          </h2>

          <div className="relative text-center border-2 border-dashed border-white/40 bg-white/10 backdrop-blur-sm p-6 rounded-md">
            <div className="w-10 h-10 mx-auto mb-2 rounded-md bg-white/10 flex items-center justify-center">
              <img
                src="/assets/images/icon-upload.svg"
                alt="Upload Icon"
                className="w-5 h-5"
              />
            </div>
            <p className="text-sm text-white/80">
              Drag and drop or click to upload
            </p>

            {fileName && (
              <p className="mt-2 text-white text-sm truncate">{fileName}</p>
            )}

            <input
              type="file"
              accept="image/*"
              className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setFileName(file.name);
                } else {
                  setFileName("");
                }
              }}
            />
          </div>

          <div className="flex items-center gap-2 mt-1">
            <img className="h-4 w-4" src="/assets/images/icon-info.svg" />
            <p className="text-xs text-[#D1CCD9]">
              Upload your photo (JPG or PNG, max size: 500KB)
            </p>
          </div>

          {/* Fields */}
          <div className="space-y-4">
            <div>
              <p className="text-sm text-white mb-1">Full Name</p>
              <input
                type="text"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                className="w-full p-2 rounded-md bg-[#1F103E] text-white placeholder-[#D1CCD9] border border-white/30"
              />
            </div>

            <div>
              <p className="text-sm text-white mb-1">Email Address</p>
              <input
                type="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full p-2 rounded-md bg-[#1F103E] text-white placeholder-[#D1CCD9] border border-white/30"
              />
            </div>

            <div>
              <p className="text-sm text-white mb-1">GitHub Username</p>
              <input
                type="text"
                placeholder="@yourusername"
                value={formData.github}
                onChange={(e) =>
                  setFormData({ ...formData, github: e.target.value })
                }
                className="w-full p-2 rounded-md bg-[#1F103E] text-white placeholder-[#D1CCD9] border border-white/30"
              />
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={!fileName || !formData.fullName || !formData.email || !formData.github}
            className={`w-full font-semibold py-2 rounded-md transition 
    ${!fileName || !formData.fullName || !formData.email || !formData.github
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-[#F25C5C] hover:bg-[#D74E4E] text-black"
              }`}
          >
            Generate My Ticket
          </button>
        </form>
      ) : (
        <FormTicket fileName={fileName} formData={formData} />
      )}
    </>
  );
};
