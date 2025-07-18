export function Footer() {
  return (
    <footer className="bg-[#D5451B] text-white py-12 px-4">
      <div className="container mx-auto">
        <div className="flex justify-between space-x-10 mb-4">
          <div className="flex-1">
            <div className="flex items-center">
              <img src="logo-white.svg" height="24" width="24" />
              <span className="font-league font-extrabold text-xl">Yog</span>
              <span className="font-jaini text-xl font-light">Shaktihi</span>
            </div>
            <p className="text-orange-100">Where Energy Meets Purpose</p>
          </div>
          <div className="flex-2">
            <h3 className="text-lg font-medium mb-[2px] mt-[4px]">
              Contact Info
            </h3>
            <div className="space-y-0 text-orange-100">
              <div className="flex items-center">
                <img
                  src="instagram-logo.png"
                  height="16"
                  width="16"
                  alt="instagram logo"
                  className="rounded-full"
                />
                <span className="ml-[5px]">yogshaktihi</span>
              </div>
              <p>📞 +91 76685 10005</p>
              <p>✉️ info@yogshaktihi.in</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
