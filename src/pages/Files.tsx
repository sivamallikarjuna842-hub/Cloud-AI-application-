import { useState } from 'react';
import { Upload, Download, Share2, FolderOpen, File, MoreVertical } from 'lucide-react';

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
  const filteredFiles = files.filter((f) => f.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleDelete = (id: number) => {
    setFiles(files.filter((f) => f.id !== id));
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
        <button className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-3 font-medium text-white hover:from-violet-600 hover:to-indigo-700">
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
    </div>
  );
}
