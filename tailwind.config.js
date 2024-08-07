module.exports = {
    content: ["./src/**/*.{js,jsx,ts,tsx}"],
    purge: ['src/**/*.js', 'src/**/*.jsx', 'src/**/*.ts', 'src/**/*.tsx'],
    corePlugins: {
      preflight: false,
    },
    theme: {
        extend: {},
    },
    plugins: [],
};