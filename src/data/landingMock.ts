import { BarChart3, BookOpenCheck, BrainCircuit, CheckCircle2, FlaskConical, GraduationCap, LineChart, Lock, Medal, Radar, Route, ShieldCheck, Sparkles, Users } from "lucide-react";

export const landingNav = ["About", "Tracks", "Learning Journey", "Labs", "AI Judge", "Dashboard", "Roadmap"];

export const heroStats = ["5 trục năng lực", "AI Judge", "Rubric-based Assessment", "Capstone Project"];

export const trackPrograms = [
  {
    id: "A1",
    title: "AI Direction",
    status: "Available",
    description: "Học cách giao việc cho AI bằng scope, constraints, plan-first và evidence.",
    icon: BrainCircuit,
    highlight: true
  },
  {
    id: "A2",
    title: "Context Engineering",
    status: "Coming Soon",
    description: "Thiết kế context pack, memory, examples và project guidance bền vững.",
    icon: Lock
  },
  {
    id: "A3",
    title: "AI Coding Workflow",
    status: "Coming Soon",
    description: "Biến AI coding thành quy trình có checkpoint, lab và review gate.",
    icon: Route
  },
  {
    id: "A4",
    title: "Evaluation & Quality",
    status: "Coming Soon",
    description: "Đánh giá output AI, phát hiện lỗi logic, security và hallucination.",
    icon: ShieldCheck
  },
  {
    id: "A5",
    title: "Product Delivery",
    status: "Coming Soon",
    description: "Từ prototype tới capstone sản phẩm có rubric và mentor review.",
    icon: Medal
  }
];

export const journeySteps = [
  { title: "Lesson", description: "Micro-lesson có mục tiêu rõ, ví dụ mẫu và nhiệm vụ thực hành.", icon: BookOpenCheck },
  { title: "Checkpoint", description: "Mini-evidence xác nhận learner hiểu đúng trước khi đi tiếp.", icon: CheckCircle2 },
  { title: "Lab", description: "Thực hành trong sandbox với ràng buộc scope và submission log.", icon: FlaskConical },
  { title: "MCQ Gate", description: "Scenario questions kiểm khả năng phán đoán, không học vẹt định nghĩa.", icon: Radar },
  { title: "Capstone", description: "Bài tổng hợp theo node, yêu cầu plan, prompt log, diff và evidence.", icon: GraduationCap },
  { title: "AI Rubric Scoring", description: "Judge trả criteria met/not-met; app tính level bằng luật rubric.", icon: Sparkles }
];

export const featuredLesson = {
  title: "A1.L2.N1 - Define AI Product Direction",
  eyebrow: "Featured lesson preview",
  estimatedTime: "45 minutes",
  objectives: [
    "Define product intent before prompting an AI agent.",
    "Write scoped prompts with explicit constraints and acceptance criteria.",
    "Produce mini-evidence that mentors can inspect."
  ],
  activities: ["Prompt critique", "Plan-first lab", "Scope guard simulation", "Peer review"],
  submission: "Submit a direction brief, approved plan, prompt log and acceptance criteria."
};

export const rubricCards = [
  { id: "C1", title: "Clarity", description: "Task intent, scope and expected outcome are stated precisely." },
  { id: "C2", title: "Reasoning", description: "Learner explains why constraints and plan choices fit the task." },
  { id: "C3", title: "Feasibility", description: "The plan is practical, sequenced and testable inside the sandbox." },
  { id: "C4", title: "Evidence", description: "Submission includes quotes, logs, screenshots or diffs that prove behavior." },
  { id: "C5", title: "Product Thinking", description: "Learner connects AI output to user needs, risk and delivery quality." }
];

export const scorePanel = [
  { label: "Clarity", score: 92 },
  { label: "Reasoning", score: 86 },
  { label: "Feasibility", score: 88 },
  { label: "Evidence", score: 81 },
  { label: "Product Thinking", score: 84 }
];

export const mentorMetrics = [
  { label: "Learner progress", value: "78%", icon: Users },
  { label: "Gate pass rate", value: "64%", icon: LineChart },
  { label: "Capstone submissions", value: "128", icon: GraduationCap },
  { label: "AI scoring consistency", value: "0.82", icon: BarChart3 },
  { label: "Track completion", value: "41%", icon: Medal }
];

export const studentStories = [
  {
    name: "Minh Anh",
    role: "Junior Frontend Developer",
    quote: "The rubric made my AI workflow visible. I learned how to prove that the prompt, plan and output were actually aligned.",
    result: "Passed A1 Gate after two capstone iterations"
  },
  {
    name: "Quang Huy",
    role: "Computer Science Student",
    quote: "Instead of asking AI to code everything, I started defining scope, constraints and review evidence before implementation.",
    result: "Improved capstone feasibility score by 21%"
  },
  {
    name: "Lan Phương",
    role: "Product-minded Builder",
    quote: "The mentor dashboard helped me understand where my reasoning was weak, not just whether the final demo looked good.",
    result: "Moved from L1 to L2 in the A1 track"
  }
];

export const roadmapNews = [
  { title: "Track A1 released", description: "AI Direction is available as the vertical reference prototype.", tag: "Available" },
  { title: "Context Engineering coming soon", description: "Upcoming modules will formalize durable project context and reusable guidance.", tag: "Next" },
  { title: "Mentor review dashboard planned", description: "Rubric comments, cohort insights and consistency checks are on the roadmap.", tag: "Planned" },
  { title: "Team-based capstone planned", description: "Learners will coordinate AI-assisted product delivery in teams.", tag: "Research" }
];

export const footerColumns = [
  { title: "Product", links: ["Prototype", "AI Judge", "Rubrics", "Mentor Dashboard"] },
  { title: "Learning Tracks", links: ["A1 Direction", "A2 Context", "A3 Workflow", "A4 Quality", "A5 Delivery"] },
  { title: "Resources", links: ["Docs Audit", "Capstone Guide", "Assessment Bank", "Roadmap"] },
  { title: "Contact", links: ["VCoder Lab", "Mentor Program", "Academic Partners", "Research Notes"] }
];
