import Beu from '../assets/Beu.png';

const SocialMedia = () => {
  return (
    <div className="flex min-h-screen justify-center items-center bg-purple-800 p-4">
      <div className="flex flex-col justify-center items-center bg-gray-500 rounded-lg p-6 w-full max-w-md sm:max-w-lg">
        <img
          src={Beu}
          alt="Beulah Ude"
          className="rounded-full w-24 h-24 sm:w-32 sm:h-32 object-cover mb-4"
        />
        <h1 className="text-white text-xl sm:text-2xl font-bold">Beulah Ude</h1>
        <p className="text-white text-sm sm:text-base">Lagos, Nigeria</p>
        <p className="text-white text-sm sm:text-base mb-6">Frontend Developer, Passionate Writer</p>

        <div className="flex flex-col w-full space-y-3">
          <a
            href="https://web3-portfolio-liart.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-purple-200 text-gray-800 font-medium p-3 rounded-full text-center w-full hover:bg-purple-600 hover:text-white transition duration-300"
          >
            Website
          </a>
          <a
            href="https://www.linkedin.com/in/beulahude/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-purple-200 text-gray-800 font-medium p-3 rounded-full text-center w-full hover:bg-purple-600 hover:text-white transition duration-300"
          >
            LinkedIn
          </a>
          <a
            href="https://x.com/beutech_codes?s=21"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-purple-200 text-gray-800 font-medium p-3 rounded-full text-center w-full hover:bg-purple-600 hover:text-white transition duration-300"
          >
            X (Twitter)
          </a>
          <a
            href="https://www.instagram.com/beutech_codes?igsh=MXJtOThpZm5zNTliNg%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-purple-200 text-gray-800 font-medium p-3 rounded-full text-center w-full hover:bg-purple-600 hover:text-white transition duration-300"
          >
            Instagram
          </a>
          <a
            href="https://github.com/Beutife"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-purple-200 text-gray-800 font-medium p-3 rounded-full text-center w-full hover:bg-purple-600 hover:text-white transition duration-300"
          >
            Github  
          </a>
        </div>
      </div>
    </div>
  );
};

export default SocialMedia;