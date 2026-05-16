import type { Product, Collection } from '~/types/products';

export const PRODUCTS: Product[] = [
  {
    id: 'ethereal-solitaire',
    name: 'The Ethereal Solitaire',
    category: 'Engagement',
    price: 4250,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGM0sllyHGkr70YAyqEM3TGOCc_W0QhtjE4MQJfk042yhjHwL0R0nWgnzcS424bIUQO_D3vU4tj7FFMl2xAIEVjaoH_Pq95q3eMoScUEdurhTFFpc8dr6-uO8AkuN5hqKM0GebeJCYsktCS4cYExC_RGJDBMtNz23vWfvPupSGlmtBJ4aoeJlj_rOoKNSPs5GpahbpZb1Dyp7DHGnjCZSNJpnvb_cKZ9RdUr0kaRMQagmz2uz2dR9mCYPsceyuFs1-2Q8w44_EhWqQ',
    description: 'A timeless silhouette designed to elevate the natural brilliance of a single, hand-selected laboratory-grown diamond. Ethically sourced and masterfully set.',
    specs: {
      metal: 'Platinum',
      carat: '2.5',
      cut: 'Excellent',
      color: 'D (Colorless)',
      clarity: 'VVS1'
    }
  },
  {
    id: 'lumina-oval-halo',
    name: 'Lumina Oval Halo',
    category: 'Engagement',
    price: 3800,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlkDy9lls3YWa3wJ4Pkx5UADP3iX8fV1PqpfaAJPD-aQRNP47YOf7SGG9wPnHMO_z_td09Pru4AAyTKCHafOelrYRL1nYYUl9SZnr3eGH48FIElANcb_YdhFs0GCgnpWFLGUHzKI8aESkkHcxa6qF666pY4D4r-GFSocx7W1F_ebYoaNb1__aZ1Y2rOTZxz_NtAh-JbQ13g-fQEq4k9hz0m3VlgXSbtSoOLB3sj7-gTnHTBpgM55Pks21dRjBsiZI-cjAOCmypRecJ',
    description: 'Close-up luxury product shot of an oval-cut diamond ring with a delicate pavé halo and band.',
    specs: {
      metal: '18K Yellow Gold',
      carat: '1.8',
      cut: 'Excellent',
      color: 'E',
      clarity: 'VS1'
    }
  },
  {
    id: 'horizon-emerald',
    name: 'The Horizon Emerald',
    category: 'Engagement',
    price: 5600,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAonc4t0m_UorcLcFBud6nummpABpDq5ZvwsVzmeQ6U8QqUucSQ3tY6wP_AAzsMh2Eykw_r5XO46tXcPjBS-tDaREZNd3J3B-4cFjXdRBE4OS6w3n6hUTTMhVZ11OW7Pthfn27kW7MDJMKbgrwvl7fRLLACT97FjEKCggsceqfUTPCAPt4LceqCrI4meGsBcAyz23gtR7cwVx37eNSk3OPNo4flKRzxa4AaqEbWZJfeT6xHQ7M67tlSTCP6l7l8oxpBihs87zgfMZuu',
    description: 'A minimalist photograph of a stunning emerald-cut diamond ring on a rose gold band.',
    specs: {
      metal: 'Rose Gold',
      carat: '3.0',
      cut: 'Excellent',
      color: 'F',
      clarity: 'VVS2'
    }
  },
  {
    id: 'celestial-pear',
    name: 'The Celestial Pear',
    category: 'Engagement',
    price: 4100,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCh-4lYOFo18qZL0kqWs-4GTGD-XZE1un2-BC3GuzreFxFdJ3jJMoTGXumOZK1XwGWLunjyFd56TNatDA8uwLmnncwk-JqBEU1AGpYfrAwWiGCa_zVh6c1dBjdkznj1tVaD0ON_cnBxa8ImHdIR7EN43BDWgIQpivvKbQ1AHQsgqKeoOVnC4HzuLfK8sDFimD9FM6ZF4Iy5DFpETUvvk_8vl6Tw9o3YI69jhn1W7dWtCfXZFcZcQLg96J1quaNSebULtgCT_tC2EOWo',
    description: 'High-end editorial jewelry photography featuring a pear-shaped diamond engagement ring.',
    specs: {
      metal: 'White Gold',
      carat: '2.0',
      cut: 'Excellent',
      color: 'D',
      clarity: 'VVS1'
    }
  }
];

export const COLLECTIONS: Collection[] = [
  {
    id: 'engagement',
    name: 'Engagement',
    cta: 'Shop Diamonds',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJjDrIGYHNbovaKNsJQT53WkjZFQTZK-BxG8niVwSn80q-4F0KdfI9ahAn__8M8UQvAer3oi8dnznSvJAzjio4H1TLVlX1BbEwMHEIWky5K4wrdeFCmiGoze987rjiZ_wcB-HK-Yr1AxKJxYbPo3KRBdmrMIjp7DEimyJ0uGCUYJcD93i-Oqi4Vh3ge_zltYIU5EooBKxIr-8yRvvIMqOwJ1CG_eSH1vYH5xAYuSH-G2r_QclVC9uqglD2tXs2cFrfCXpx6RM4r_mR'
  },
  {
    id: 'necklaces',
    name: 'Necklaces',
    cta: 'Shop Fine Jewelry',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBL8cfZ4sxfpT3TjpYXbqk9hwR8us0l25Du332jgkrTalZJHE7RZdV_YkiAEpW4vTOt-ORAfCPe9zmqsbpWnDIcuER9soVYkOo6_k8-OXhUNksLXdZg0mrPHAPE9ZMR_Ys3Ys9r2zO0MmJsuPAUOw2rBR0fjf0jrSFLkMyeP7MAEkPHs27SH62wQVyr_Jlc-bFKfl6IgZOAIne98kB8N4DCt2hPdfoiBVPKVn86u9kC-BQtzwNFauZhgTh0kefIYrTdkOfxHcsnhmyO'
  },
  {
    id: 'bracelets',
    name: 'Bracelets',
    cta: 'Shop Occasions',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDv2K1BR8-tznQik-1Xgo2J72O5xwyKp-uAzUgSYoEj9IdElUX342EHMWyjXv0QwpqyBvAG4F7vbwixYD6quU_mBfEPVN6X7SZTI8k4pofo9QkK3riD1SlSz-N8rjkOWP9dfZjrr1GPuSfETdUAopGAZ17RLWHljyVpKtqwaf3p2Zk4Iw-zggZxJceHkF3ruBQceajyFANIfcYAQp3_MjH6lm-GOclvv-xheiCq_yl0XO-geJzoQQ5knQFyZF4s1lMenWjbtqnMX3SO'
  }
];

export const GALLERY = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDiJ8MlRzZ7qtT3JQX7u0M7QjsHBBMW364JPMJlhHGdF3DgwbCmfo5f1nXWBlKfz0iuMPQUu7oSDYQIT-lZ8vor2qlqyX6Zzl6JKT3PCTfemCxA80t7Ya_dOZG4UqwepQPcSJY0fp038qj58AvpMgw5ogCNRg-1ljTEMp_2YWBUbrqFAR_Vzm6g7vYqEn_x1JppCRbUFf6caA7PMHf2U9JULddl6fRta8t2frxI-u2JD672kz-78HGXN5V6DBCDYAVZ612JFxW23EQj',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA4kSVxRnW0iPdyE6t1B5R1u8WVMFnTuFmf2jooPrQatJ34A0lfxEnV0bdRZcIc5cxiafRLM5aq2ZgteM7_FblUEfC5WSQdtpwi8z6X4wc3VY_27YmPh5J922Bu8NrSerzZO-_8HoRYpl_GhDVYhGNBsVuIyQxAt5gqtzx7ssydG3Yu2PS-ziIWsmNVjwoZM8pw8hjAp7kus4KLozVR52fqT5QWRQ9E-rkPiLnGHT9fxVuxXqRcJjFIDjg51p4m7QA1t2RYw3CmZXsu',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCy8FCjceiWHGfc9BitrLxNwoD0WCEY0-fkxbkJcTSlORRoNPo9uuA6QKkTXDuTFqAP8Jyf1FoAjSPwgjqpCg5z4UWNws1hu3QYKhyIQuGlwGJGTkjTw-WbIzxvdOlf-wp6V_uewU3A1wMDbP60grblHCQ3U-T2AKChHt-INLPoR_WGGUwRg6IKl6EE0NVYdBdltBdBWq-q6e19e3hRkX1cdpdjAWgroSz3-fI3pH85HDYFjw5rL9jcqwI5sJtrx74hxRVrWWCt0yj8',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBmZ9jubTfD7IhwQGalQXANjlB5Slas_dG8tNjcziUUU1lcHJfCpGCYBE8Zi-T6LyQvqIEmCzb3t_hBDJotVDvG5JGoim9a8ViPIgh-kjaL-FT772jXf1W3uQcy1-02kQGKB95xYdr-fhz68zEvqfyyjzMEC7FxbnAGe-wwqwSBTfZhXVcKEprg1Qhp7sGUzFu8Gv-Rv6U0LcplX0LBL7TkSPxgQJHQiZklT6ZpWUYutBudfYjB4eciokcXWreQMxV_-bLcIXgcgehf'
];
