type PropsType = {
  children: React.ReactNode;
  title: string;
  color: string;
  value: string;
  description: string;
};

const Card = ({ children, title, color, value, description }: PropsType) => {
  return (
    <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
      <div
        className={`bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr text-white shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center ${color}`}
      >
        {children}
      </div>
      <div className="p-4 text-right">
        <p className="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">
          {title}
        </p>
        <h4 className="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">
          {value}
        </h4>
      </div>
      <div className="border-t border-blue-gray-50 p-4">
        <p className="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
};

export default Card;
