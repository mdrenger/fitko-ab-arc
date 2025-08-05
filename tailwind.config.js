module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // IT-PLR colors
        'itplr_blau-1': '#003B5C',
        'itplr_blau-2': '#1A658F',
        'itplr_blau-3': '#0092CB',
        'itplr_blau-4': '#56B7E6',
        'itplr_blau-5': '#ABDBF3',
        'itplr_blau-6': '#D5EDF9',
        'itplr_grau-1': '#BCBCBC',
        'itplr_grau-2': '#CACACA',
        'itplr_grau-3': '#D6D6D6',
        'itplr_grau-4': '#E3E3E3',
        'itplr_senf': '#E4C166',
        'itplr_malve': '#B5838D',
        'itplr_opal': '#52796F',
        'itplr_muskat': '#A9927D',
        'itplr_ampel_rot': '#EF233C',
        'itplr_ampel_gelb': '#FCBF49',
        'itplr_ampel_gruen': '#90BE6D',
      },
    },
  borderColor: theme => ({
      ...theme('colors')
  }),
},
  plugins: [],
};

