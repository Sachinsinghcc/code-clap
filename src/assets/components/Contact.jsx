import Footer from "./Footer";
import HeaderBlock from "./HeaderBlock";

const Contact = () => {
  return (
    <div>
      <HeaderBlock title="CONTACT US" />
      <div className="mt-10 mx-4 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-4">
        <div className="bg-gray-600 px-10 py-8 text-white flex gap-2  text-lg rounded">
          <p>NAME:</p>
          <input
            type="text"
            placeholder="John Doe"
            className="text-white outline-0"
          />
        </div>
        <div className="bg-gray-600 px-10 py-8 text-white flex gap-2  text-lg rounded">
          <p>EMAIL:</p>
          <input
            type="text"
            placeholder="johndoe@email.com"
            className="text-white outline-0"
          />
        </div>
        <div className="bg-gray-600 px-10 py-8 text-white flex gap-2  text-lg rounded lg:row-start-3 lg:row-end-3">
          <p>MOBILE:</p>
          <input
            type="text"
            placeholder="+00-0000000000"
            className="text-white outline-0"
          />
        </div>
        <div className="bg-gray-600 px-10 py-8 text-white flex gap-2  text-lg rounded lg:col-span-2">
          <p>MESSAGE:</p>
          <textarea
            type="text"
            placeholder="johndoe@email.com"
            className="text-white outline-0"
            cols="35"
            rows="10"
          />
        </div>
        <button className="primaryBlueBg py-4 text-white rounded lg:cursor-pointer">
          SUBMIT
        </button>
      </div>
      <Footer />
    </div>
  );
};
export default Contact;
