import SideButton from "./SideButton.jsx";

const Sidebar = () => {
  return (
    <aside>
      <SideButton text="Notes" icon="lightbulb" />
      <SideButton text="Reminders" icon="notifications" />
      <SideButton text="Inspiration" icon="label" />
      <SideButton text="Other" icon="label" />
      <SideButton text="Personal" icon="label" />
      <SideButton text="Work" icon="label" />
      <SideButton text="Edit labels" icon="edit" />
      <SideButton text="Archive" icon="archive" />
      <SideButton text="Trash" icon="delete" />
    </aside>
  );
};

export default Sidebar;