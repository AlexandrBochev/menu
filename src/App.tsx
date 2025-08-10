import { Header } from "./components/header";
import { Menu } from "./components/menu";
import { data } from "./data";
import { useMenu } from "./lib/hooks";
import { getCategories } from "./lib/utils";

const categories = getCategories(data);

export const App = () => {
  const { menu, handleCategoryChange } = useMenu(data);

  return (
    <div className="center-container">
      <Header categories={categories} onCategoryChange={handleCategoryChange} />
      <main>
        <Menu menu={menu} className="menu" />
      </main>
    </div>
  );
};
