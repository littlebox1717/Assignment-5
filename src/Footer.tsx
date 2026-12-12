import logo from "./assets/logo-text.png";

const Footer = () => {
  return (
    <div className="container mx-auto p-8 my-16">
      <div className=" grid sm:grid-cols-1 md:grid-cols-12 gap-8">
        <div className="col-span-3 md:w-full  sm:w-xl sm:mx-auto">
          <div className="flex justify-center lg:justify-start">
            <img
              src={logo}
              alt="logo"
              className="object-contain mb-4 w-39"
            />
          </div>

          <p className="text-gray-600 text-center md:text-left mx-auto text-[18px]">
            Curated tools, technologies, and resources for developers building
            modern software.
          </p>

          <ul className="text-gray-700 gap-3 flex my-4 font-semibold list-disc md:list-none list-inside sm:justify-center sm:mx-auto md:justify-start">
            <li>
              <a href="https://github.com ">GitHub</a>
            </li>
            <li>
              <a href="https://x.com">Twitter</a>
            </li>
            <li>
              <a href="https://linkedin.com">LinkedIn</a>
            </li>
          </ul>
        </div>

        <div className="col-span-9">
          <div className="hidden md:grid grid-cols-3 gap-3">
            <div>
              <h2 className=" mb-4 text-[16px] font-semibold">PRODUCT</h2>
              <div className="text-gray-600 leading-8.75  list-none">
                <p>
                  <li>
                    <a href="#">Home</a>
                  </li>
                </p>
                <p>
                  <li>
                    <a href="#">Technologies</a>
                  </li>
                </p>
                <p>
                  <li>
                    <a href="#">Projects</a>
                  </li>
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-4 text-[16px] font-semibold">COMPANY</h2>
              <div className="text-gray-600 leading-8.75 list-none">
                <p>
                  <li>
                    <a href="#">About</a>
                  </li>
                </p>
                <p>
                  <li>
                    <a href="#">Contact</a>
                  </li>
                </p>
                <p>
                  <li>
                    <a href="">Careers</a>
                  </li>
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-4 text-[16px] font-semibold">LEGAL</h2>
              <div className="text-gray-600 leading-8.75 list-none">
                <p>
                  <li>
                    <a href="#">Privacy Policy</a>
                  </li>
                </p>
                <p>
                  <li>
                    <a href="#">Terms of Service</a>
                  </li>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr className="border-gray-300 my-6" />
      <div className="flex justify-between text-gray-400">
        <p>© 2026 Dev Stack. All rights reserved.</p>
        <div className="flex gap-4">
          <div className="flex gap-4 list-none">
            <p>
              <li>
                <a href="#">Privacy</a>
              </li>
            </p>
            <p>
              <li>
                <a href="#">Terms</a>
              </li>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
//footer section1
