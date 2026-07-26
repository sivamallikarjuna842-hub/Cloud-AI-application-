import { useState, useRef } from 'react';
import { Upload, Download, Share2, FolderOpen, File, MoreVertical, X, CheckCircle } from 'lucide-react';

interface FileItem {
  id: number;
  name: string;
  type: string;
  size: string;
  modified: string;
  owner: string;
  shared: boolean;
}

export default function Files() {
  const [files, setFiles] = useState<FileItem[]>([
    { id: 1, name: 'Project Documentation.pdf', type: 'PDF', size: '2.4 MB', modified: '2 days ago', owner: 'You', shared: true },
    { id: 2, name: 'Team Budget 2024.xlsx', type: 'Excel', size: '1.1 MB', modified: '1 week ago', owner: 'Alice', shared: true },
    { id: 3, name: 'Design Assets.zip', type: 'Archive', size: '45.2 MB', modified: '3 days ago', owner: 'You', shared: false },
    { id: 4, name: 'Q1 Analytics Report.docx', type: 'Word', size: '890 KB', modified: '5 days ago', owner: 'Bob', shared: true },
    { id: 5, name: 'Client Presentation.pptx', type: 'PowerPoint', size: '15.6 MB', modified: '1 day ago', owner: 'You', shared: true },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const filteredFiles = files.filter((f) => f.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleDelete = (id: number) => {
    setFiles(files.filter((f) => f.id !== id));
  };

  const handleUploadClick = () => {
    setShowUploadModal(true);
    setUploadProgress(0);
    setUploadComplete(false);
    setSelectedFiles([]);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFiles(Array.from(e.target.files));
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getFileType = (name: string): string => {
    const ext = name.split('.').pop()?.toLowerCase();
    const typeMap: Record<string, string> = {
      pdf: 'PDF', doc: 'Word', docx: 'Word', xls: 'Excel', xlsx: 'Excel',
      ppt: 'PowerPoint', pptx: 'PowerPoint', zip: 'Archive', rar: 'Archive',
      png: 'Image', jpg: 'Image', jpeg: 'Image', gif: 'Image', svg: 'Image',
      mp4: 'Video', mov: 'Video', mp3: 'Audio', wav: 'Audio',
    };
    return typeMap[ext || ''] || 'File';
  };

  const handleUpload = () => {
    if (selectedFiles.length === 0) return;
    setUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 25;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setUploadProgress(100);
        setUploading(false);
        setUploadComplete(true);

        // Add files to the list
        const newFiles: FileItem[] = selectedFiles.map((file, index) => ({
          id: Date.now() + index,
          name: file.name,
          type: getFileType(file.name),
          size: formatFileSize(file.size),
          modified: 'Just now',
          owner: 'You',
          shared: false,
        }));
        setFiles((prev) => [...newFiles, ...prev]);

        // Close modal after a short delay
        setTimeout(() => {
          setShowUploadModal(false);
          setSelectedFiles([]);
        }, 1500);
      } else {
        setUploadProgress(Math.round(progress));
      }
    }, 300);
  };

  const getFileIcon = () => {
    return <File className="h-5 w-5" />;
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">File Storage</h1>
          <p className="mt-2 text-slate-400">Manage and share your team files</p>
        </div>
        <button
          onClick={handleUploadClick}
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-3 font-medium text-white hover:from-violet-600 hover:to-indigo-700"
        >
          <Upload className="h-5 w-5" />
          Upload File
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <p className="text-sm text-slate-400">Total Files</p>
          <p className="mt-1 text-2xl font-bold text-white">248</p>
        </div>
        <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <p className="text-sm text-slate-400">Storage Used</p>
          <p className="mt-1 text-2xl font-bold text-white">8.5 GB</p>
        </div>
        <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <p className="text-sm text-slate-400">Storage Limit</p>
          <p className="mt-1 text-2xl font-bold text-white">100 GB</p>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <FolderOpen className="h-4 w-4" />
        <span>My Files</span>
      </div>

      {/* Search */}
      <div className="flex gap-3">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search files..."
          className="flex-1 rounded-lg border border-slate-700 bg-slate-800/40 px-4 py-2 text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
        />
      </div>

      {/* Files List */}
      <div className="rounded-xl border border-slate-700 bg-slate-800/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-800/50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Type</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Size</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Modified</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Owner</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Shared</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFiles.map((file) => (
                <tr
                  key={file.id}
                  className="border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {getFileIcon()}
                      <span className="text-sm text-white font-medium">{file.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">{file.type}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{file.size}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{file.modified}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{file.owner}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        file.shared
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-slate-700/50 text-slate-400'
                      }`}
                    >
                      {file.shared ? 'Shared' : 'Private'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button className="rounded p-2 text-slate-400 hover:bg-slate-700/50">
                        <Download className="h-4 w-4" />
                      </button>
                      <button className="rounded p-2 text-slate-400 hover:bg-slate-700/50">
                        <Share2 className="h-4 w-4" />
                      </button>
                      <div className="relative group">
                        <button className="rounded p-2 text-slate-400 hover:bg-slate-700/50">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                        <div className="absolute right-0 mt-2 w-40 rounded-lg border border-slate-700 bg-slate-800 shadow-lg hidden group-hover:block">
                          <button
                            onClick={() => handleDelete(file.id)}
                            className="w-full rounded-lg px-4 py-2 text-left text-sm text-red-400 hover:bg-slate-700/50"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
          <div className="rounded-xl border border-slate-700 bg-slate-800 p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Upload Files</h2>
              <button
                onClick={() => setShowUploadModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-700/50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!uploadComplete ? (
              <div className="space-y-4">
                {/* File Drop Zone */}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="cursor-pointer rounded-lg border-2 border-dashed border-slate-600 bg-slate-800/50 p-8 text-center hover:border-violet-500/50 transition-colors"
                >
                  <Upload className="mx-auto h-10 w-10 text-slate-400 mb-3" />
                  <p className="text-sm font-medium text-slate-200">
                    Click to select files
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    PDF, Word, Excel, Images, and more
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>

                {/* Selected Files */}
                {selectedFiles.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-300">
                      {selectedFiles.length} file(s) selected
                    </p>
                    <div className="max-h-32 overflow-y-auto space-y-1">
                      {selectedFiles.map((file, i) => (
                        <div key={i} className="flex items-center justify-between rounded-lg bg-slate-700/50 px-3 py-2">
                          <span className="text-sm text-slate-200 truncate mr-2">{file.name}</span>
                          <span className="text-xs text-slate-400 flex-shrink-0">{formatFileSize(file.size)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Progress Bar */}
                {uploading && (
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-400">Uploading...</span>
                      <span className="text-xs font-bold text-violet-400">{uploadProgress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-700/50 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-violet-500 to-indigo-600 transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Upload Button */}
                <button
                  onClick={handleUpload}
                  disabled={selectedFiles.length === 0 || uploading}
                  className="w-full rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-3 font-medium text-white hover:from-violet-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {uploading ? 'Uploading...' : 'Upload Files'}
                </button>
              </div>
            ) : (
              <div className="py-8 text-center">
                <CheckCircle className="mx-auto h-12 w-12 text-emerald-400 mb-3" />
                <p className="text-lg font-semibold text-white">Upload Complete!</p>
                <p className="mt-1 text-sm text-slate-400">
                  {selectedFiles.length} file(s) uploaded successfully
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
