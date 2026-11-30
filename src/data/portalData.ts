export interface SubjectRecord {
  code: string;
  name: string;
  credits: number;
  faculty: string;
  internalMarks: number;
  internalMax: number;
  externalMarks: number | null;
  externalMax: number;
  grade: string;
  gradePoint: number | null;
  attendance: number;
  examMode: 'Online Proctored Exam' | 'Online Viva & Practical' | 'Online Defense';
}

export interface SemesterRecord {
  semester: number;
  label: string;
  session: string;
  status: 'Completed' | 'In Progress';
  sgpa: number | null;
  totalCredits: number;
  earnedCredits: number;
  subjects: SubjectRecord[];
}

export interface AssignmentItem {
  id: string;
  semester: number;
  subjectCode: string;
  subjectName: string;
  title: string;
  description: string;
  dueDate: string;
  submittedDate?: string;
  fileName?: string;
  status: 'Pending' | 'Submitted' | 'Graded';
  marks?: number;
  maxMarks: number;
  feedback?: string;
}

export interface ExamQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  marks: number;
}

export interface OnlineExamItem {
  id: string;
  semester: number;
  subjectCode: string;
  subjectName: string;
  title: string;
  type: 'Online Quiz / Unit Test' | 'Online Mid-Term' | 'Online End-Term Exam' | 'Online Viva-Voce';
  date: string;
  day?: string;
  timeWindow: string;
  durationMinutes: number;
  totalMarks: number;
  obtainedMarks?: number;
  status: 'Live Now' | 'Scheduled' | 'Completed';
  proctoringMode: string;
  sessionId?: string;
  questions?: ExamQuestion[];
  vivaLink?: string;
}

export interface FeeRecord {
  semester: number;
  label: string;
  registrationFee: number;
  tuitionFee: number;
  examFee: number;
  total: number;
  paidAmount: number;
  dueAmount: number;
  paidOn: string;
  receiptNo: string;
  mode: string;
  status: 'Paid' | 'Pending';
}

export interface PlacementDrive {
  id: string;
  company: string;
  role: string;
  ctc: string;
  mode: string;
  deadline: string;
  eligibility: string;
  applied: boolean;
}

export interface DissertationMilestone {
  id: string;
  phase: string;
  title: string;
  date: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  remarks: string;
}

export const EXAM_SCHEDULE_META = {
  office: 'Office of the Controller of Examinations',
  title: 'M.TECH. END SEMESTER EXAMINATION SCHEDULE — DECEMBER 2026 / JANUARY 2027',
  refNo: 'EXAM/MTECH/2026-27/001',
  issuedOn: '10/11/2026',
  programme: 'M.Tech (Computer Science & Engineering)',
  examTime: '10:00 AM – 01:00 PM IST',
  modeNote: 'All Examinations & Viva-Voce Conducted 100% Online (AI + Remote Proctored)',
};

export const STUDENT_PROFILE = {
  name: 'Deepak Singh',
  enrollmentNo: 'UU24MTCS0042',
  rollNo: '240105042',
  course: 'M.Tech — Computer Science & Engineering (CSE)',
  shortCourse: 'M.Tech CSE',
  school: 'Uttaranchal Institute of Technology (UIT)',
  university: 'Uttaranchal University',
  batch: 'Dec 2024 – Jan 2027',
  currentSemester: 4,
  totalSemesters: 4,
  section: 'M.Tech CSE (AI & Systems)',
  mentor: 'Dr. Anurag Sharma',
  mentorDesignation: 'Associate Professor, Dept. of CSE',
  dissertationTitle:
    'Federated Deep Learning for Privacy-Preserving Medical Image Diagnostics',
  cgpa: 7.81,
  overallAttendance: 76.4,
  email: 'deepak.singh.mtcs24@uttaranchaluniversity.ac.in',
  phone: '+91 91490 98087',
  dob: '14 Aug 2001',
  bloodGroup: 'B+',
  campusAddress: 'Arcadia Grant, Premnagar, Dehradun, Uttarakhand — 248007',
  examModeNote: '100% Online Proctored Examination & E-Assessment System',
};

export const SEMESTERS: SemesterRecord[] = [
  {
    semester: 1,
    label: 'Semester 1',
    session: 'Dec 2024 – May 2025',
    status: 'Completed',
    sgpa: 7.63,
    totalCredits: 19,
    earnedCredits: 19,
    subjects: [
      {
        code: 'MT-101',
        name: 'Advanced Engineering Mathematics',
        credits: 4,
        faculty: 'Dr. Meenakshi Verma',
        internalMarks: 21,
        internalMax: 30,
        externalMarks: 48,
        externalMax: 70,
        grade: 'B+',
        gradePoint: 7,
        attendance: 68,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-102',
        name: 'Research Methodology & IPR',
        credits: 2,
        faculty: 'Dr. Shalini Rawat',
        internalMarks: 23,
        internalMax: 30,
        externalMarks: 54,
        externalMax: 70,
        grade: 'A',
        gradePoint: 8,
        attendance: 74,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-103',
        name: 'Core Subject I: Advanced Data Structures & Algorithms',
        credits: 4,
        faculty: 'Dr. Rakesh Kumar',
        internalMarks: 24,
        internalMax: 30,
        externalMarks: 55,
        externalMax: 70,
        grade: 'A',
        gradePoint: 8,
        attendance: 76,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-104',
        name: 'Core Subject II: Machine Learning & Pattern Recognition',
        credits: 4,
        faculty: 'Dr. Anurag Sharma',
        internalMarks: 24,
        internalMax: 30,
        externalMarks: 53,
        externalMax: 70,
        grade: 'A',
        gradePoint: 8,
        attendance: 79,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-105',
        name: 'Elective I: Advanced Operating Systems',
        credits: 3,
        faculty: 'Prof. Vivek Joshi',
        internalMarks: 19,
        internalMax: 30,
        externalMarks: 45,
        externalMax: 70,
        grade: 'B',
        gradePoint: 6,
        attendance: 64,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-151',
        name: 'Advanced Algorithms & ML Lab',
        credits: 2,
        faculty: 'Dr. Anurag Sharma',
        internalMarks: 44,
        internalMax: 50,
        externalMarks: 43,
        externalMax: 50,
        grade: 'A+',
        gradePoint: 9,
        attendance: 90,
        examMode: 'Online Viva & Practical',
      },
    ],
  },
  {
    semester: 2,
    label: 'Semester 2',
    session: 'Jun 2025 – Nov 2025',
    status: 'Completed',
    sgpa: 8.05,
    totalCredits: 19,
    earnedCredits: 19,
    subjects: [
      {
        code: 'MT-201',
        name: 'Deep Learning & Neural Architectures',
        credits: 4,
        faculty: 'Dr. Anurag Sharma',
        internalMarks: 26,
        internalMax: 30,
        externalMarks: 59,
        externalMax: 70,
        grade: 'A+',
        gradePoint: 9,
        attendance: 78,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-202',
        name: 'Distributed & Cloud Computing',
        credits: 4,
        faculty: 'Dr. Pankaj Negi',
        internalMarks: 23,
        internalMax: 30,
        externalMarks: 54,
        externalMax: 70,
        grade: 'A',
        gradePoint: 8,
        attendance: 71,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-203',
        name: 'Big Data Analytics & NoSQL Systems',
        credits: 4,
        faculty: 'Prof. Nitin Bisht',
        internalMarks: 21,
        internalMax: 30,
        externalMarks: 49,
        externalMax: 70,
        grade: 'B+',
        gradePoint: 7,
        attendance: 65,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-204',
        name: 'Network & Information Security',
        credits: 3,
        faculty: 'Dr. Pooja Chauhan',
        internalMarks: 24,
        internalMax: 30,
        externalMarks: 53,
        externalMax: 70,
        grade: 'A',
        gradePoint: 8,
        attendance: 73,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-251',
        name: 'Deep Learning & Cloud Lab',
        credits: 2,
        faculty: 'Dr. Anurag Sharma',
        internalMarks: 45,
        internalMax: 50,
        externalMarks: 44,
        externalMax: 50,
        grade: 'A+',
        gradePoint: 9,
        attendance: 91,
        examMode: 'Online Viva & Practical',
      },
      {
        code: 'MT-252',
        name: 'Mini Project & Technical Seminar-I',
        credits: 2,
        faculty: 'Dr. Rakesh Kumar',
        internalMarks: 41,
        internalMax: 50,
        externalMarks: 40,
        externalMax: 50,
        grade: 'A',
        gradePoint: 8,
        attendance: 77,
        examMode: 'Online Viva & Practical',
      },
    ],
  },
  {
    semester: 3,
    label: 'Semester 3',
    session: 'Dec 2025 – May 2026',
    status: 'Completed',
    sgpa: 7.74,
    totalCredits: 19,
    earnedCredits: 19,
    subjects: [
      {
        code: 'MT-211',
        name: 'Natural Language Processing & LLMs',
        credits: 4,
        faculty: 'Dr. Anurag Sharma',
        internalMarks: 24,
        internalMax: 30,
        externalMarks: 54,
        externalMax: 70,
        grade: 'A',
        gradePoint: 8,
        attendance: 75,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-212',
        name: 'High Performance & Edge Computing',
        credits: 4,
        faculty: 'Dr. Pankaj Negi',
        internalMarks: 22,
        internalMax: 30,
        externalMarks: 49,
        externalMax: 70,
        grade: 'B+',
        gradePoint: 7,
        attendance: 67,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-213',
        name: 'Computer Vision & Medical Image Analytics',
        credits: 3,
        faculty: 'Dr. Pooja Chauhan',
        internalMarks: 23,
        internalMax: 30,
        externalMarks: 52,
        externalMax: 70,
        grade: 'A',
        gradePoint: 8,
        attendance: 72,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-214',
        name: 'Dissertation Phase-I (Literature & Synopsis)',
        credits: 6,
        faculty: 'Dr. Anurag Sharma',
        internalMarks: 41,
        internalMax: 50,
        externalMarks: 40,
        externalMax: 50,
        grade: 'A',
        gradePoint: 8,
        attendance: 90,
        examMode: 'Online Defense',
      },
      {
        code: 'MT-253',
        name: 'Technical Seminar-II & Research Draft',
        credits: 2,
        faculty: 'Dr. Shalini Rawat',
        internalMarks: 37,
        internalMax: 50,
        externalMarks: 36,
        externalMax: 50,
        grade: 'B+',
        gradePoint: 7,
        attendance: 74,
        examMode: 'Online Viva & Practical',
      },
    ],
  },
  {
    semester: 4,
    label: 'Semester 4 (Final)',
    session: 'Jun 2026 – Jan 2027',
    status: 'In Progress',
    sgpa: null,
    totalCredits: 21,
    earnedCredits: 0,
    subjects: [
      {
        code: 'MT-301',
        name: 'Core Subject V: Advanced Distributed AI & Dissertation',
        credits: 6,
        faculty: 'Dr. Anurag Sharma',
        internalMarks: 24,
        internalMax: 30,
        externalMarks: null,
        externalMax: 70,
        grade: 'In Progress',
        gradePoint: null,
        attendance: 79,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-302',
        name: 'Elective V: Federated Learning & Privacy Systems',
        credits: 4,
        faculty: 'Dr. Pooja Chauhan',
        internalMarks: 22,
        internalMax: 30,
        externalMarks: null,
        externalMax: 70,
        grade: 'In Progress',
        gradePoint: null,
        attendance: 69,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-303',
        name: 'Elective VI: Generative AI & Multimodal Architectures',
        credits: 4,
        faculty: 'Dr. Pankaj Negi',
        internalMarks: 21,
        internalMax: 30,
        externalMarks: null,
        externalMax: 70,
        grade: 'In Progress',
        gradePoint: null,
        attendance: 66,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-304',
        name: 'Open Elective: AI Ethics, Governance & MLOps',
        credits: 3,
        faculty: 'Dr. Shalini Rawat',
        internalMarks: 23,
        internalMax: 30,
        externalMarks: null,
        externalMax: 70,
        grade: 'In Progress',
        gradePoint: null,
        attendance: 74,
        examMode: 'Online Proctored Exam',
      },
      {
        code: 'MT-305',
        name: 'Seminar / Viva-Voce & Thesis Defense',
        credits: 4,
        faculty: 'Dr. Anurag Sharma',
        internalMarks: 42,
        internalMax: 50,
        externalMarks: null,
        externalMax: 50,
        grade: 'In Progress',
        gradePoint: null,
        attendance: 90,
        examMode: 'Online Defense',
      },
    ],
  },
];

export const INITIAL_ASSIGNMENTS: AssignmentItem[] = [
  // Semester 4 (Active / Current — Jun 2026 to Jan 2027)
  {
    id: 'ASG-401',
    semester: 4,
    subjectCode: 'MT-305',
    subjectName: 'Seminar / Viva-Voce & Thesis Defense',
    title: 'Final Thesis Pre-Submission Draft & Plagiarism Report',
    description:
      'Upload the complete formatted M.Tech dissertation PDF along with the Turnitin similarity report (<10%) ahead of the 06 Jan 2027 Online Viva.',
    dueDate: '15 Dec 2026',
    status: 'Pending',
    maxMarks: 25,
  },
  {
    id: 'ASG-402',
    semester: 4,
    subjectCode: 'MT-304',
    subjectName: 'Open Elective: AI Ethics, Governance & MLOps',
    title: 'CI/CD Pipeline & Model Drift Monitoring Case Study',
    description:
      'Design a reproducible MLOps pipeline using MLflow & Docker with automated fairness/drift checks.',
    dueDate: '10 Dec 2026',
    status: 'Pending',
    maxMarks: 20,
  },
  {
    id: 'ASG-403',
    semester: 4,
    subjectCode: 'MT-301',
    subjectName: 'Core Subject V: Advanced Distributed AI',
    title: 'System Architecture & Federated Inference Benchmark Report',
    description:
      'Submit latency, throughput, and container resource benchmarks for your distributed inference API.',
    dueDate: '25 Nov 2026',
    submittedDate: '24 Nov 2026',
    fileName: 'Deepak_Singh_MT301_Benchmark_v2.pdf',
    status: 'Submitted',
    maxMarks: 25,
  },
  {
    id: 'ASG-404',
    semester: 4,
    subjectCode: 'MT-302',
    subjectName: 'Elective V: Federated Learning & Privacy Systems',
    title: 'IEEE / Scopus Conference Paper Camera-Ready Manuscript',
    description:
      'Submit the research paper manuscript on Privacy-Preserving Medical Image Diagnostics.',
    dueDate: '15 Nov 2026',
    submittedDate: '13 Nov 2026',
    fileName: 'FedMed_IEEE_Manuscript_Deepak.pdf',
    status: 'Graded',
    marks: 24,
    maxMarks: 25,
    feedback: 'Strong experimental ablation and clear differential privacy guarantees.',
  },
  // Semester 3 (Completed — Dec 2025 to May 2026)
  {
    id: 'ASG-301',
    semester: 3,
    subjectCode: 'MT-211',
    subjectName: 'Natural Language Processing & LLMs',
    title: 'LoRA Fine-Tuning of Llama-3 on Medical QA Dataset',
    description: 'Implement parameter-efficient fine-tuning and evaluate BLEU/ROUGE scores.',
    dueDate: '18 Mar 2026',
    submittedDate: '17 Mar 2026',
    fileName: 'LoRA_Medical_QA_Deepak.ipynb',
    status: 'Graded',
    marks: 20,
    maxMarks: 20,
    feedback: 'Excellent notebook structure and quantization comparison.',
  },
  {
    id: 'ASG-302',
    semester: 3,
    subjectCode: 'MT-214',
    subjectName: 'Dissertation Phase-I',
    title: 'Approved Synopsis & Literature Survey (25+ Papers)',
    description: 'Systematic review of Federated Learning in Healthcare.',
    dueDate: '20 Apr 2026',
    submittedDate: '18 Apr 2026',
    fileName: 'Dissertation_Phase1_Synopsis.pdf',
    status: 'Graded',
    marks: 23,
    maxMarks: 25,
    feedback: 'Well-structured gap analysis; approved for Phase-II.',
  },
  // Semester 2 (Completed — Jun 2025 to Nov 2025)
  {
    id: 'ASG-201',
    semester: 2,
    subjectCode: 'MT-201',
    subjectName: 'Deep Learning & Neural Architectures',
    title: 'Vision Transformer (ViT) vs ResNet-50 Comparative Study',
    description: 'Train both architectures on CIFAR-100 and analyze attention maps.',
    dueDate: '14 Sep 2025',
    submittedDate: '12 Sep 2025',
    fileName: 'ViT_vs_ResNet50_Deepak.pdf',
    status: 'Graded',
    marks: 19,
    maxMarks: 20,
    feedback: 'Insightful visualization of self-attention heads.',
  },
  // Semester 1 (Completed — Dec 2024 to May 2025)
  {
    id: 'ASG-101',
    semester: 1,
    subjectCode: 'MT-103',
    subjectName: 'Core Subject I: Advanced Data Structures & Algorithms',
    title: 'Amortized Analysis of Fibonacci Heaps & Disjoint Sets',
    description: 'Formal potential-method proofs and C++ benchmark implementation.',
    dueDate: '20 Feb 2025',
    submittedDate: '19 Feb 2025',
    fileName: 'FibHeap_Analysis_Deepak.pdf',
    status: 'Graded',
    marks: 18,
    maxMarks: 20,
    feedback: 'Clean asymptotic proofs and benchmark plots.',
  },
];

export const INITIAL_ONLINE_EXAMS: OnlineExamItem[] = [
  // Live Now Practice / Unit Tests
  {
    id: 'EXM-304-UT',
    semester: 4,
    subjectCode: 'MT-304',
    subjectName: 'Open Elective: AI Ethics, Governance & MLOps',
    title: 'Online Unit Test II — MLOps & Responsible AI',
    type: 'Online Quiz / Unit Test',
    date: '30 Nov 2026',
    day: 'Monday',
    timeWindow: 'Open Today (09:00 AM – 11:59 PM)',
    durationMinutes: 15,
    totalMarks: 20,
    status: 'Live Now',
    proctoringMode: 'AI Webcam + Tab-Lock Browser',
    questions: [
      {
        id: 'q1',
        question:
          'Which metric specifically measures whether a model’s positive predictions are equally accurate across protected demographic groups?',
        options: [
          'Equalized Odds',
          'Predictive Parity',
          'Cosine Similarity',
          'Silhouette Score',
        ],
        correctIndex: 1,
        marks: 4,
      },
      {
        id: 'q2',
        question: 'In an MLOps pipeline, what does "Data Drift" refer to?',
        options: [
          'Degradation of GPU memory during training',
          'Change in the statistical distribution of production input features over time',
          'Overfitting on the training dataset',
          'Loss of model weights in version control',
        ],
        correctIndex: 1,
        marks: 4,
      },
      {
        id: 'q3',
        question:
          'Which technique allows training a shared global model across hospitals without centralizing raw patient data?',
        options: [
          'Federated Learning',
          'K-Means Clustering',
          'Grid Search CV',
          'Batch Normalization',
        ],
        correctIndex: 0,
        marks: 4,
      },
      {
        id: 'q4',
        question:
          'What is the primary purpose of a Model Registry (e.g., MLflow Model Registry) in MLOps?',
        options: [
          'Storing raw unlabeled images',
          'Versioning, stage transitions (Staging/Production), and lineage tracking of trained models',
          'Replacing Kubernetes ingress controllers',
          'Encrypting SQL database passwords',
        ],
        correctIndex: 1,
        marks: 4,
      },
      {
        id: 'q5',
        question:
          'Under Differential Privacy, what parameter (ε) controls the trade-off between privacy guarantee and model utility?',
        options: [
          'Learning rate',
          'Privacy budget (Epsilon)',
          'Dropout probability',
          'Momentum coefficient',
        ],
        correctIndex: 1,
        marks: 4,
      },
    ],
  },
  {
    id: 'EXM-301-MOCK',
    semester: 4,
    subjectCode: 'MT-301',
    subjectName: 'Core Subject V: Advanced Distributed AI',
    title: 'Online End-Term Mock Assessment (M.Tech CSE Sem 4)',
    type: 'Online Quiz / Unit Test',
    date: '30 Nov 2026',
    day: 'Monday',
    timeWindow: 'Open Today (Anytime)',
    durationMinutes: 12,
    totalMarks: 16,
    status: 'Live Now',
    proctoringMode: 'Online Proctored Exam Portal',
    questions: [
      {
        id: 'm1',
        question:
          'What is the worst-case time complexity of searching for an element in a balanced B+ Tree of order m with n keys?',
        options: ['O(n)', 'O(log_m n)', 'O(m log n)', 'O(1)'],
        correctIndex: 1,
        marks: 4,
      },
      {
        id: 'm2',
        question:
          'In the Transformer architecture, why is scaled dot-product attention divided by √d_k?',
        options: [
          'To reduce memory usage by half',
          'To prevent dot products from growing large in magnitude and pushing softmax into regions with tiny gradients',
          'To convert token embeddings into one-hot vectors',
          'To eliminate positional encodings',
        ],
        correctIndex: 1,
        marks: 4,
      },
      {
        id: 'm3',
        question:
          'According to the CAP theorem, a distributed data store under a network partition (P) must choose between:',
        options: [
          'Consistency (C) and Availability (A)',
          'Atomicity (A) and Durability (D)',
          'Latency (L) and Throughput (T)',
          'Sharding (S) and Replication (R)',
        ],
        correctIndex: 0,
        marks: 4,
      },
      {
        id: 'm4',
        question:
          'Which gradient-based explanation method highlights regions of a medical image most influential to a CNN prediction?',
        options: ['Grad-CAM', 'PCA', 'SMOTE', 'DBSCAN'],
        correctIndex: 0,
        marks: 4,
      },
    ],
  },
  // Official Sem 4 End-Semester Online Schedule (Dec 2026 / Jan 2027)
  {
    id: 'EXM-MT301',
    semester: 4,
    subjectCode: 'MT-301',
    subjectName: 'Core Subject V: Advanced Distributed AI & Dissertation',
    title: 'End-Semester Online Theory Examination (Core Subject V)',
    type: 'Online End-Term Exam',
    date: '28 Dec 2026',
    day: 'Monday',
    timeWindow: '10:00 AM – 01:00 PM IST',
    durationMinutes: 180,
    totalMarks: 70,
    status: 'Scheduled',
    proctoringMode: 'AI Webcam + Remote Proctored Online Exam',
  },
  {
    id: 'EXM-MT302',
    semester: 4,
    subjectCode: 'MT-302',
    subjectName: 'Elective V: Federated Learning & Privacy Systems',
    title: 'End-Semester Online Theory Examination (Elective V)',
    type: 'Online End-Term Exam',
    date: '30 Dec 2026',
    day: 'Wednesday',
    timeWindow: '10:00 AM – 01:00 PM IST',
    durationMinutes: 180,
    totalMarks: 70,
    status: 'Scheduled',
    proctoringMode: 'AI Webcam + Remote Proctored Online Exam',
  },
  {
    id: 'EXM-MT303',
    semester: 4,
    subjectCode: 'MT-303',
    subjectName: 'Elective VI: Generative AI & Multimodal Architectures',
    title: 'End-Semester Online Theory Examination (Elective VI)',
    type: 'Online End-Term Exam',
    date: '02 Jan 2027',
    day: 'Saturday',
    timeWindow: '10:00 AM – 01:00 PM IST',
    durationMinutes: 180,
    totalMarks: 70,
    status: 'Scheduled',
    proctoringMode: 'AI Webcam + Remote Proctored Online Exam',
  },
  {
    id: 'EXM-MT304',
    semester: 4,
    subjectCode: 'MT-304',
    subjectName: 'Open Elective: AI Ethics, Governance & MLOps',
    title: 'End-Semester Online Theory Examination (Open Elective)',
    type: 'Online End-Term Exam',
    date: '04 Jan 2027',
    day: 'Monday',
    timeWindow: '10:00 AM – 01:00 PM IST',
    durationMinutes: 180,
    totalMarks: 70,
    status: 'Scheduled',
    proctoringMode: 'AI Webcam + Remote Proctored Online Exam',
  },
  {
    id: 'EXM-MT305',
    semester: 4,
    subjectCode: 'MT-305',
    subjectName: 'Seminar / Viva-Voce & Thesis Defense',
    title: 'Final M.Tech Seminar / Online Viva-Voce & Defense',
    type: 'Online Viva-Voce',
    date: '06 Jan 2027',
    day: 'Wednesday',
    timeWindow: '10:00 AM – 01:00 PM IST',
    durationMinutes: 180,
    totalMarks: 50,
    status: 'Scheduled',
    proctoringMode: 'UU Online Viva Room (Video + Screen Share)',
    vivaLink: 'https://meet.uttaranchaluniversity.ac.in/mtech-viva-uu24mtcs0042',
  },
  // Completed Online Exams from Semesters 1–3
  {
    id: 'EXM-301-END',
    semester: 3,
    subjectCode: 'MT-211',
    subjectName: 'Natural Language Processing & LLMs',
    title: 'End-Semester Online Examination',
    type: 'Online End-Term Exam',
    date: '12 May 2026',
    timeWindow: '10:00 AM – 01:00 PM IST',
    durationMinutes: 180,
    totalMarks: 70,
    obtainedMarks: 54,
    status: 'Completed',
    proctoringMode: 'AI Webcam + Tab-Lock Browser',
    sessionId: 'UU-ONL-2026-88312',
  },
  {
    id: 'EXM-304-VIVA',
    semester: 3,
    subjectCode: 'MT-214',
    subjectName: 'Dissertation Phase-I',
    title: 'Synopsis Online Defense & Viva',
    type: 'Online Viva-Voce',
    date: '18 May 2026',
    timeWindow: '02:00 PM – 02:45 PM IST',
    durationMinutes: 45,
    totalMarks: 50,
    obtainedMarks: 40,
    status: 'Completed',
    proctoringMode: 'UU Online Viva Room',
    sessionId: 'UU-VIVA-2026-44109',
  },
  {
    id: 'EXM-201-END',
    semester: 2,
    subjectCode: 'MT-201',
    subjectName: 'Deep Learning & Neural Architectures',
    title: 'End-Semester Online Examination',
    type: 'Online End-Term Exam',
    date: '14 Nov 2025',
    timeWindow: '10:00 AM – 01:00 PM IST',
    durationMinutes: 180,
    totalMarks: 70,
    obtainedMarks: 59,
    status: 'Completed',
    proctoringMode: 'AI Webcam + Tab-Lock Browser',
    sessionId: 'UU-ONL-2025-51920',
  },
  {
    id: 'EXM-101-END',
    semester: 1,
    subjectCode: 'MT-103',
    subjectName: 'Core Subject I: Advanced Data Structures & Algorithms',
    title: 'End-Semester Online Examination',
    type: 'Online End-Term Exam',
    date: '12 May 2025',
    timeWindow: '10:00 AM – 01:00 PM IST',
    durationMinutes: 180,
    totalMarks: 70,
    obtainedMarks: 55,
    status: 'Completed',
    proctoringMode: 'AI Webcam + Tab-Lock Browser',
    sessionId: 'UU-ONL-2025-19402',
  },
];

export const DISSERTATION_MILESTONES: DissertationMilestone[] = [
  {
    id: 'DIS-1',
    phase: 'Phase I (Sem 3)',
    title: 'Topic Registration & Problem Statement',
    date: 'Jan 2026',
    status: 'Completed',
    remarks: 'Approved by Departmental Research Committee (DRC).',
  },
  {
    id: 'DIS-2',
    phase: 'Phase I (Sem 3)',
    title: 'Synopsis & Literature Review Online Defense',
    date: 'May 2026',
    status: 'Completed',
    remarks: 'Scored 45/50 in Online Viva. Cleared for implementation.',
  },
  {
    id: 'DIS-3',
    phase: 'Phase II (Sem 4)',
    title: 'Federated Training Prototype & Differential Privacy Eval',
    date: 'Oct 2026',
    status: 'Completed',
    remarks: 'Achieved 94.2% AUC on ChestX-ray14 with ε=2.0.',
  },
  {
    id: 'DIS-4',
    phase: 'Phase II (Sem 4)',
    title: 'Final Thesis Pre-Submission & Plagiarism Check',
    date: '15 Dec 2026',
    status: 'In Progress',
    remarks: 'Upload final PDF & Turnitin report (<10% similarity).',
  },
  {
    id: 'DIS-5',
    phase: 'Phase II (Sem 4)',
    title: 'MT-305 Seminar / Online Viva-Voce & Thesis Defense',
    date: '06 Jan 2027',
    status: 'Upcoming',
    remarks: 'Official Online Defense scheduled 10:00 AM – 01:00 PM IST.',
  },
];

export const FEE_RECORDS: FeeRecord[] = [
  {
    semester: 1,
    label: 'Semester 1 (Dec 2024 – May 2025)',
    registrationFee: 8000,
    tuitionFee: 121500,
    examFee: 3500,
    total: 133000,
    paidAmount: 133000,
    dueAmount: 0,
    paidOn: '02 Dec 2024',
    receiptNo: 'UU/RCPT/2024/11042',
    mode: 'UPI / NetBanking',
    status: 'Paid',
  },
  {
    semester: 2,
    label: 'Semester 2 (Jun 2025 – Nov 2025)',
    registrationFee: 0,
    tuitionFee: 121500,
    examFee: 3500,
    total: 125000,
    paidAmount: 125000,
    dueAmount: 0,
    paidOn: '05 Jun 2025',
    receiptNo: 'UU/RCPT/2025/20419',
    mode: 'NetBanking',
    status: 'Paid',
  },
  {
    semester: 3,
    label: 'Semester 3 (Dec 2025 – May 2026)',
    registrationFee: 0,
    tuitionFee: 121500,
    examFee: 3500,
    total: 125000,
    paidAmount: 125000,
    dueAmount: 0,
    paidOn: '04 Dec 2025',
    receiptNo: 'UU/RCPT/2025/31877',
    mode: 'UPI / NetBanking',
    status: 'Paid',
  },
  {
    semester: 4,
    label: 'Semester 4 (Jun 2026 – Jan 2027)',
    registrationFee: 0,
    tuitionFee: 123500,
    examFee: 4500,
    total: 128000,
    paidAmount: 100000,
    dueAmount: 28000,
    paidOn: '08 Jun 2026 (Part)',
    receiptNo: 'UU/RCPT/2026/40915',
    mode: 'NEFT / NetBanking',
    status: 'Pending',
  },
];

export const INITIAL_PLACEMENTS: PlacementDrive[] = [
  {
    id: 'PLC-1',
    company: 'TCS Research & Innovation',
    role: 'Research Engineer — Applied AI',
    ctc: '₹11.5 LPA',
    mode: 'Online Technical Test + Virtual Interview',
    deadline: '12 Dec 2026',
    eligibility: 'M.Tech CSE | CGPA ≥ 7.5',
    applied: true,
  },
  {
    id: 'PLC-2',
    company: 'NVIDIA Graphics (India)',
    role: 'Deep Learning Systems Intern / Engineer',
    ctc: '₹18.0 LPA',
    mode: 'Online Coding Assessment + Technical Rounds',
    deadline: '20 Dec 2026',
    eligibility: 'M.Tech CSE | CGPA ≥ 8.0',
    applied: false,
  },
  {
    id: 'PLC-3',
    company: 'Infosys Center for Emerging Tech',
    role: 'Specialist Programmer (MLOps)',
    ctc: '₹9.5 LPA',
    mode: 'Online Proctored Test + Virtual HR',
    deadline: '08 Jan 2027',
    eligibility: 'M.Tech CSE | No Active Backlogs',
    applied: false,
  },
];

export const NOTICES = [
  {
    id: 'N-1',
    tag: 'Exam Schedule',
    title: 'M.Tech Sem IV End-Term Online Datesheet Issued (28 Dec 2026 – 06 Jan 2027)',
    date: '10 Nov 2026',
    body: 'Ref. No. EXAM/MTECH/2026-27/001: Exams run 10:00 AM – 01:00 PM in 100% Online Proctored Mode. No exams on Sundays or holidays (25 Dec 2026, 01 Jan 2027).',
  },
  {
    id: 'N-2',
    tag: 'Dissertation',
    title: 'M.Tech CSE Final Thesis Pre-Submission & MT-305 Online Viva',
    date: '26 Nov 2026',
    body: 'Upload your final thesis PDF and Turnitin report before 15 Dec 2026 for the 06 Jan 2027 Online Viva-Voce.',
  },
  {
    id: 'N-3',
    tag: 'Placement Cell',
    title: 'Campus Placement Drive — NVIDIA & TCS Research',
    date: '22 Nov 2026',
    body: 'Eligible final-semester M.Tech CSE students (Batch Dec 2024 – Jan 2027) can apply through Thesis & Placements.',
  },
];
