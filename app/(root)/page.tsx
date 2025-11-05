import MyTestComponent from "@/componets/clientComponnet";

export default function Home() {
  console.log("Test console log");

  return (
    <main>
      <div>
        Hello World!
      </div>
      <MyTestComponent />
    </main>
  );
}
