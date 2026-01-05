
import { Course } from './types';

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Lập trình React Toàn Diện 2024',
    description: 'Học React từ cơ bản đến nâng cao với dự án thực tế. Tìm hiểu về Hooks, Context, và State Management.',
    instructor: 'TS. Nguyễn Văn A',
    instructorImage: 'https://picsum.photos/seed/instr1/100/100',
    thumbnail: 'https://picsum.photos/seed/react/800/450',
    category: 'Development',
    level: 'Intermediate',
    rating: 4.8,
    studentsCount: 1250,
    progress: 45,
    lessons: [
      { id: '1-1', title: 'Giới thiệu khóa học', duration: '10:00', type: 'video', content: 'Chào mừng bạn đến với khóa học React.' },
      { id: '1-2', title: 'Cài đặt môi trường', duration: '15:00', type: 'video', content: 'Hướng dẫn cài đặt Node.js và VS Code.' },
      { id: '1-3', title: 'JSX & Props', duration: '25:00', type: 'video', content: 'Tìm hiểu về cú pháp JSX và cách truyền dữ liệu.' }
    ]
  },
  {
    id: '2',
    title: 'Thiết kế UI/UX cho Người mới bắt đầu',
    description: 'Khám phá thế giới thiết kế với Figma. Học về màu sắc, typography và bố cục.',
    instructor: 'Trần Thị B',
    instructorImage: 'https://picsum.photos/seed/instr2/100/100',
    thumbnail: 'https://picsum.photos/seed/design/800/450',
    category: 'Design',
    level: 'Beginner',
    rating: 4.9,
    studentsCount: 3400,
    progress: 10,
    lessons: [
      { id: '2-1', title: 'Nguyên lý thiết kế', duration: '20:00', type: 'text', content: 'Học về 7 nguyên lý cơ bản trong thiết kế.' }
    ]
  },
  {
    id: '3',
    title: 'Data Science với Python',
    description: 'Phân tích dữ liệu lớn và học máy cơ bản bằng thư viện Pandas, NumPy và Scikit-learn.',
    instructor: 'Lê Văn C',
    instructorImage: 'https://picsum.photos/seed/instr3/100/100',
    thumbnail: 'https://picsum.photos/seed/data/800/450',
    category: 'Data Science',
    level: 'Advanced',
    rating: 4.7,
    studentsCount: 890,
    progress: 0,
    lessons: []
  }
];

export const CATEGORIES = ['All', 'Development', 'Design', 'Data Science', 'Business', 'Marketing'];
