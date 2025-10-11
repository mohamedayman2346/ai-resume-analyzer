import Navbar from "~/components/navbar";
import type { Route } from "./+types/home";
import ResumeCard from "~/components/ResumeCard";
import { usePuterStore } from "~/lib/Puter";
import { Link, useNavigate } from "react-router";
import { useEffect, useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart feedback for your dream job!" },
  ];
}

export default function Home() {

  const { auth, kv } = usePuterStore();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState<Resume[]>([])
  const [loadingResume, setLoadingResume] = useState(false)

  useEffect( () => {
    if(!auth.isAuthenticated)
        navigate("/auth?next=/");
  } ,[auth.isAuthenticated])

  useEffect( () => {
    const LoadResumes = async () => {
      setLoadingResume(true)

      const resumes = (await kv.list('resume:*', true) ) as KVItem[];
      const parsedResumes = resumes?.map( (resume) => (
        JSON.parse(resume.value) as Resume
      ))
      console.log(parsedResumes)

      setResumes(parsedResumes || []);
      setLoadingResume(false);
    }

    LoadResumes()
  },[])

  
  return (
    <main className='bg-[url("/images/bg-main.svg")] bg-cover '>
      <Navbar />
      <section className="main-section">
        <div className="page-heading py-16">
          <h1>Track Your Application & Resume Rating</h1>
          {!loadingResume && resumes.length === 0 ? (
            <h2>No resumes Found. Upload Ypur First resume to get feedback</h2>
          ): (
            <h2>Review Your Submissions and check AI-powered feedback.</h2>

          )}
        </div>

        {loadingResume && (
          <div className = 'flex flex-col items-center justify-center'>
            <img src="../../public/images/resume-scan-2.gif" alt="gif" className="w-[200px]" />
          </div>
        )}

      {!loadingResume &&  resumes.length > 0 && (
        <div className="resumes-section">
          {resumes.map((resume) => (
            <ResumeCard key={resume.id} resume={resume} />
          ))}
        </div>
      )}

      {!loadingResume && resumes.length === 0 && (
        <div className="flex flex-col items-center justify-center mt-10 gap-4">
          <Link to ='/upload' className="primary-button w-fit text-xl font-semibold">Upload Resume</Link>
        </div>
      ) }

      </section>
    </main>
  );
}
