import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const ApplyFormPage = () => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    role: "",
    skills: "",
  });

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitForm = () => {
    setSubmitted(true);
  };

  return (
    <div className="pt-28 min-h-screen bg-gradient-to-br from-black via-purple-900 to-black text-white px-4">

      {/* HERO */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 text-transparent bg-clip-text">
          Start Your Tech Journey 🚀
        </h1>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          Work on real-world projects, gain industry experience and build your portfolio with Aparaitech.
        </p>
      </div>

      {/* PROGRESS */}
      <div className="max-w-xl mx-auto mb-10">
        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className="h-2 bg-gradient-to-r from-yellow-400 to-pink-500"
            animate={{ width: `${step * 33}%` }}
          />
        </div>
      </div>

      {/* SUCCESS */}
      {submitted ? (
        <div className="text-center mt-20">
          <CheckCircle className="mx-auto text-green-400 mb-4" size={60} />
          <h2 className="text-3xl font-bold">Application Submitted 🎉</h2>
          <p className="text-gray-400 mt-2">
            We'll contact you soon. Keep learning & building 🚀
          </p>
        </div>
      ) : (
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-xl mx-auto bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-2xl"
        >

          {step === 1 && (
            <>
              <h2 className="text-xl mb-6 font-semibold">👤 Personal Details</h2>
              <input
                name="fullName"
                onChange={handleChange}
                placeholder="Full Name"
                className="input-field mb-4"
              />
              <input
                name="email"
                onChange={handleChange}
                placeholder="Email Address"
                className="input-field"
              />
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="text-xl mb-6 font-semibold">💼 Role & Skills</h2>
              <input
                name="role"
                onChange={handleChange}
                placeholder="Preferred Role (Frontend, AI, etc)"
                className="input-field mb-4"
              />
              <textarea
                name="skills"
                onChange={handleChange}
                placeholder="Your Skills (React, Node, Python...)"
                className="input-field"
              />
            </>
          )}

          {step === 3 && (
            <div className="text-center">
              <h2 className="text-xl mb-6 font-semibold">🚀 Review</h2>
              <p className="text-gray-300">👤 {formData.fullName}</p>
              <p className="text-gray-300">📧 {formData.email}</p>
              <p className="text-gray-300">💼 {formData.role}</p>

              <button
                onClick={submitForm}
                className="mt-6 px-6 py-3 bg-green-500 rounded-xl hover:scale-105"
              >
                Submit Application 🚀
              </button>
            </div>
          )}

          {/* BUTTONS */}
          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button onClick={() => setStep(step - 1)}>⬅ Back</button>
            )}
            {step < 3 && (
              <button
                onClick={() => setStep(step + 1)}
                className="px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl"
              >
                Next →
              </button>
            )}
          </div>

        </motion.div>
      )}
    </div>
  );
};

export default ApplyFormPage;