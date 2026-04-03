import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Search, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const OpenPositionsPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const jobs = [
    { id: 1, title: "Frontend Developer", location: "Remote" },
    { id: 2, title: "Backend Developer", location: "Pune" },
    { id: 3, title: "AI Engineer", location: "Hybrid" },
    { id: 4, title: "UI/UX Designer", location: "Remote" },
  ];

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pt-28 min-h-screen bg-gradient-to-br from-black via-indigo-900 to-black text-white px-4">

      {/* HERO */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          Open Opportunities 🚀
        </h1>
        <p className="text-gray-400 mt-3">
          Join Aparaitech and build real-world tech projects
        </p>
      </div>

      {/* SEARCH */}
      <div className="max-w-xl mx-auto mb-12 relative">
        <Search className="absolute left-4 top-3 text-gray-400" />
        <input
          placeholder="Search roles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 p-3 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20"
        />
      </div>

      {/* JOB GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {filteredJobs.map((job, i) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl hover:border-blue-400"
          >
            <Briefcase className="mb-4 text-blue-400" />

            <h3 className="text-xl font-bold">{job.title}</h3>

            <div className="flex items-center gap-2 text-gray-400 mt-2">
              <MapPin size={16} />
              {job.location}
            </div>

            <button
              onClick={() => navigate(`/apply?role=${job.title}`)}
              className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105"
            >
              Apply Now 🚀
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default OpenPositionsPage;