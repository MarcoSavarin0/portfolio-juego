export default {
  devIndicators: false,
  async redirects() {
    return [{ source: '/escritorio', destination: '/', permanent: false }];
  },
};
