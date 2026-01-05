
import React from 'react';
import { Star, Users, Clock } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  onClick: (course: Course) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onClick }) => {
  return (
    <div 
      onClick={() => onClick(course)}
      className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all duration-300 cursor-pointer group"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={course.thumbnail} 
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-xs font-bold text-indigo-600">
          {course.category}
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
            course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
            course.level === 'Intermediate' ? 'bg-blue-100 text-blue-700' :
            'bg-purple-100 text-purple-700'
          }`}>
            {course.level}
          </span>
          <div className="flex items-center text-amber-500 text-sm font-semibold ml-auto">
            <Star size={14} fill="currentColor" className="mr-1" />
            {course.rating}
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-slate-800 mb-2 line-clamp-2 min-h-[3.5rem]">
          {course.title}
        </h3>
        
        <div className="flex items-center gap-2 mb-4">
          <img src={course.instructorImage} className="w-6 h-6 rounded-full" alt={course.instructor} />
          <span className="text-xs text-slate-500">{course.instructor}</span>
        </div>

        {course.progress !== undefined && (
          <div className="mb-4">
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Tiến độ</span>
              <span>{course.progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-600 rounded-full transition-all duration-1000"
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
        )}
        
        <div className="flex items-center justify-between text-slate-400 text-xs">
          <div className="flex items-center gap-1">
            <Users size={14} />
            <span>{course.studentsCount.toLocaleString()} học viên</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>{course.lessons.length} bài học</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
