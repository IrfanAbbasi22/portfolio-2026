import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The CV used to live at /mohd-irfan.pdf; links to it are already out in
      // applications and messages, so send them to the current file.
      { source: "/mohd-irfan.pdf", destination: "/Mohd_Irfan_CV.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
