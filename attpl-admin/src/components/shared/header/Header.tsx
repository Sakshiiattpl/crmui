import Breadcrumbs from "@/components/shared/header/Breadcrubs";
import Notifications from "./Notifications";
import SearchBar from "./SearchBar";
import UserMenu from "./UserMenu";

export default function Header() {
  return (
    <header
      className="
      flex
      h-20
      items-center
      justify-between
      border-b
      border-gray-200
      bg-white
      px-6
      "
    >
      <Breadcrumbs />

      <div className="flex items-center gap-4">
        <SearchBar />

        <Notifications />

        <UserMenu />
      </div>
    </header>
  );
}