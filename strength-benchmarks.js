// Published relative-strength decile cut points from van den Hoek et al. (2024).
// Values are lifted weight / competition body mass. n counts competition entries, not unique lifters.
window.GYMLOG_STRENGTH_BENCHMARKS = {
  source: {
    title: 'Normative data for the squat, bench press and deadlift exercises in powerlifting: Data from 809,986 competition entries',
    year: 2024,
    journal: 'Journal of Science and Medicine in Sport, 27(10), 734–742',
    doi: '10.1016/j.jsams.2024.07.005',
    url: 'https://doi.org/10.1016/j.jsams.2024.07.005',
    population: 'Drug-tested, unequipped powerlifting competition entries worldwide, 1968–2022',
    totalEntries: 809986,
    unit: 'successful competition 1RM / weigh-in body mass (kg/kg)',
    percentiles: [10, 50, 90],
    note: 'Competition entries can include repeated lifters. These are not general-population norms; GYMLOG e1RM is an estimate and was not measured under meet judging rules.'
  },
  groups: {
    female: {
      '12-17': {
        squat: {n: 25787, cut: [1.01, 1.45, 1.95]},
        bench: {n: 20004, cut: [0.56, 0.81, 1.14]},
        deadlift: {n: 21828, cut: [1.26, 1.76, 2.30]}
      },
      '18-35': {
        squat: {n: 127378, cut: [1.23, 1.72, 2.26]},
        bench: {n: 103984, cut: [0.67, 0.96, 1.35]},
        deadlift: {n: 113654, cut: [1.49, 2.06, 2.66]}
      },
      '36-59': {
        squat: {n: 56986, cut: [1.01, 1.51, 2.05]},
        bench: {n: 39817, cut: [0.62, 0.90, 1.28]},
        deadlift: {n: 47205, cut: [1.32, 1.88, 2.51]}
      },
      '60-79': {
        squat: {n: 6191, cut: [0.72, 1.17, 1.65]},
        bench: {n: 3925, cut: [0.49, 0.72, 1.04]},
        deadlift: {n: 5158, cut: [1.11, 1.60, 2.19]}
      }
    },
    male: {
      '12-17': {
        squat: {n: 20004, cut: [1.32, 1.92, 2.50]},
        bench: {n: 69494, cut: [0.85, 1.24, 1.63]},
        deadlift: {n: 56083, cut: [1.61, 2.28, 2.90]}
      },
      '18-35': {
        squat: {n: 103984, cut: [1.75, 2.28, 2.83]},
        bench: {n: 306061, cut: [1.19, 1.56, 1.96]},
        deadlift: {n: 249077, cut: [2.03, 2.63, 3.25]}
      },
      '36-59': {
        squat: {n: 39817, cut: [1.48, 2.03, 2.58]},
        bench: {n: 111152, cut: [1.13, 1.51, 1.92]},
        deadlift: {n: 68074, cut: [1.75, 2.34, 2.98]}
      },
      '60-79': {
        squat: {n: 3925, cut: [1.04, 1.62, 2.16]},
        bench: {n: 22289, cut: [0.88, 1.23, 1.60]},
        deadlift: {n: 13167, cut: [1.42, 2.02, 2.64]}
      }
    }
  }
};
