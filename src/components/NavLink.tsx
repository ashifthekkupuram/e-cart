type Props = {
  name: string;
};

const NavLink = ({ name }: Props) => {
  return (
    <li>
      <button className="hover:text-gray-200">
        {name}
      </button>
    </li>
  );
};

export default NavLink;
