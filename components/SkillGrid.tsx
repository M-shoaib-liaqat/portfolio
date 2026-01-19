
import React from 'react';
import { SKILL_CATEGORIES } from '../constants';

const SkillGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {SKILL_CATEGORIES.map((cat, idx) => (
        <div key={idx} className="glass p-8 rounded-3xl border border-gray-200 dark:border-white/5 hover:border-gray-300 dark:hover:border-white/10 transition-colors">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-3 text-gray-900 dark:text-white">
            <span className="w-8 h-1 bg-blue-500 rounded-full"></span>
            {cat.title}
          </h3>
          <div className="space-y-6">
            {cat.skills.map((skill, sIdx) => (
              <div key={sIdx} className="flex items-center gap-4 group">
                <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-gray-200 dark:bg-white/5 text-gray-700 dark:text-gray-400 group-hover:bg-blue-100 dark:group-hover:bg-blue-600/20 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-all">
                  <i className={`${skill.icon} text-xl`}></i>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{skill.name}</span>
                  </div>
                  <div className="h-1 w-full bg-gray-300 dark:bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 dark:bg-blue-500/50 rounded-full w-4/5"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkillGrid;
