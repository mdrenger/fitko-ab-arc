module.exports = {
    mode: 'jit',
    content: ["./src/**/*.{js,jsx,ts,tsx}"],
    corePlugins: {
      preflight: false,
    },
    theme: {
        extend: {},
    },
    plugins: [],
};