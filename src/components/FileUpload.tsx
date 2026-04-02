import React, { useState } from 'react';
import { Upload, FileText, Loader2 } from 'lucide-react';
import { parseExamDocument } from '../lib/gemini';

interface FileUploadProps {
  onTestParsed: (test: any) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onTestParsed }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size (limit to 30MB to account for base64 overhead)
    const MAX_SIZE = 30 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setError('File is too large. Please upload a file smaller than 30MB.');
      return;
    }

    if (file.type !== 'application/pdf' && file.type !== 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      setError('Please upload a PDF or DOCX file.');
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = (reader.result as string).split(',')[1];
        const parsedTest = await parseExamDocument(base64, file.type);
        onTestParsed({ ...parsedTest, id: Date.now().toString(), createdAt: Date.now() });
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      console.error(err);
      const errorMessage = err?.message || 'Failed to parse the document.';
      if (errorMessage.includes('size exceeds supported limit')) {
        setError('The file is too large for the AI to process. Please try a smaller file or split it into parts.');
      } else {
        setError(errorMessage);
      }
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-zinc-300 rounded-xl bg-zinc-50 hover:bg-zinc-100 transition-colors cursor-pointer relative">
      <input
        type="file"
        className="absolute inset-0 opacity-0 cursor-pointer"
        onChange={handleFileChange}
        disabled={isUploading}
        accept=".pdf,.docx"
      />
      {isUploading ? (
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="w-12 h-12 text-zinc-400 animate-spin" />
          <p className="text-zinc-600 font-medium italic">AI is analyzing your exam document...</p>
        </div>
      ) : (
        <div className="flex flex-col items-center space-y-4">
          <div className="p-4 bg-zinc-200 rounded-full">
            <Upload className="w-8 h-8 text-zinc-600" />
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-zinc-900">Upload Exam Paper</p>
            <p className="text-sm text-zinc-500 italic">PDF or DOCX (TOEIC Reading)</p>
          </div>
        </div>
      )}
      {error && <p className="mt-4 text-red-500 text-sm font-medium">{error}</p>}
    </div>
  );
};
