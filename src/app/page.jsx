import CustomerHomepageCardComponent from "./components/CustomerHomepageCardComponent";
import ProductHomepageCardComponent from "./components/ProductHomepageCardComponent";



export default function Home() {
  return (
    <div>
      <main className="px-4 py-6 ">
       
        <section className="flex gap-10">
        <ProductHomepageCardComponent></ProductHomepageCardComponent>
        <CustomerHomepageCardComponent></CustomerHomepageCardComponent>
        </section>
      </main>
    </div>
  );
}
