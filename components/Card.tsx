interface CardProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, onClick, className = '', hover = false }: CardProps) {
  const hoverClasses = hover ? 'hover:scale-105 hover:shadow-2xl cursor-pointer active:scale-100' : '';
  
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl shadow-lg p-6 transition-all duration-200 ${hoverClasses} ${className}`}
    >
      {children}
    </div>
  );
}
