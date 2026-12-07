// Gerado pelo Rubrica (@rubrica/core). Não edite: atualize o pacote.
// Tema do site visto pelo conector de IA (variações por bloco e receitas). O CLI regenera no update e ao trocar de tema.

export const theme = {
  "package": "@rubrica/theme-cyberpunk",
  "id": "cyberpunk",
  "label": "Cyberpunk",
  "variants": {
    "hero": [
      {
        "value": "inicio",
        "label": "Início"
      },
      {
        "value": "pagina",
        "label": "Cabeçalho de página"
      }
    ],
    "cases": [
      {
        "value": "grade",
        "label": "Grade"
      },
      {
        "value": "lista",
        "label": "Lista"
      },
      {
        "value": "pagina",
        "label": "Página do portfólio (filtro por categoria)"
      }
    ],
    "texto": [
      {
        "value": "default",
        "label": "Padrão"
      },
      {
        "value": "pessoal",
        "label": "Pessoal (cartão largo, parágrafos iguais)"
      }
    ],
    "depoimentos": [
      {
        "value": "default",
        "label": "Grade"
      },
      {
        "value": "categorias",
        "label": "Por categoria (com a contagem)"
      }
    ]
  },
  "overridden": [
    "hero",
    "servicos",
    "depoimentos",
    "curriculo",
    "cta",
    "galeria",
    "faq",
    "cases",
    "posts-recentes"
  ],
  "recipes": {
    "pessoal": [
      {
        "path": "/",
        "title": {
          "pt-BR": "Início",
          "en": "Home",
          "es": "Inicio"
        },
        "blocks": [
          {
            "type": "hero",
            "fields": {
              "eyebrow": {
                "pt-BR": "whoami",
                "en": "whoami",
                "es": "whoami"
              },
              "title": {
                "pt-BR": "Uma frase que diz o que você faz e para quem",
                "en": "One sentence on what you do and for whom",
                "es": "Una frase sobre qué haces y para quién"
              },
              "subtitle": {
                "pt-BR": "Um parágrafo curto sobre você e o tipo de trabalho que procura.",
                "en": "A short paragraph about you and the kind of work you look for.",
                "es": "Un párrafo corto sobre ti y el tipo de trabajo que buscas."
              },
              "primaryCta": {
                "label": {
                  "pt-BR": "Ver cases",
                  "en": "See cases",
                  "es": "Ver casos"
                },
                "href": "#cases"
              },
              "secondaryCta": {
                "label": {
                  "pt-BR": "Falar comigo",
                  "en": "Get in touch",
                  "es": "Hablemos"
                },
                "href": "#contato"
              },
              "showAvailability": true
            }
          },
          {
            "type": "numeros",
            "fields": {
              "items": [
                {
                  "value": "8+",
                  "label": {
                    "pt-BR": "anos de experiência",
                    "en": "years of experience",
                    "es": "años de experiencia"
                  }
                },
                {
                  "value": "40",
                  "label": {
                    "pt-BR": "projetos entregues",
                    "en": "projects delivered",
                    "es": "proyectos entregados"
                  }
                },
                {
                  "value": "15",
                  "label": {
                    "pt-BR": "clientes atendidos",
                    "en": "clients served",
                    "es": "clientes atendidos"
                  }
                }
              ]
            }
          },
          {
            "type": "cases",
            "fields": {
              "anchor": "cases",
              "title": {
                "pt-BR": "Cases em destaque",
                "en": "Featured work",
                "es": "Proyectos destacados"
              },
              "cta": {
                "label": {
                  "pt-BR": "Ver todos os projetos",
                  "en": "See all projects",
                  "es": "Ver todos los proyectos"
                },
                "href": "/portfolio"
              }
            }
          },
          {
            "type": "texto",
            "fields": {
              "title": {
                "pt-BR": "Sobre mim",
                "en": "About me",
                "es": "Sobre mí"
              },
              "body": {
                "pt-BR": "<p>Conte em poucas linhas quem você é, como trabalha e o que te move.</p>",
                "en": "<p>Say in a few lines who you are, how you work and what drives you.</p>",
                "es": "<p>Cuenta en pocas líneas quién eres, cómo trabajas y qué te mueve.</p>"
              }
            }
          },
          {
            "type": "servicos",
            "fields": {
              "title": {
                "pt-BR": "O que eu faço",
                "en": "What I do",
                "es": "Lo que hago"
              }
            }
          },
          {
            "type": "depoimentos",
            "fields": {
              "title": {
                "pt-BR": "O que falam sobre mim",
                "en": "What people say about me",
                "es": "Lo que dicen de mí"
              },
              "allowSubmission": true,
              "cta": {
                "label": {
                  "pt-BR": "Ver todos os depoimentos →",
                  "en": "View all testimonials →",
                  "es": "Ver todos los testimonios →"
                },
                "href": "/depoimentos"
              }
            }
          },
          {
            "type": "cta",
            "fields": {
              "title": {
                "pt-BR": "Vamos conversar?",
                "en": "Shall we talk?",
                "es": "¿Hablamos?"
              },
              "body": {
                "pt-BR": "Conte o contexto e eu respondo com os próximos passos.",
                "en": "Tell me the context and I'll reply with next steps.",
                "es": "Cuéntame el contexto y respondo con los próximos pasos."
              },
              "primary": {
                "label": {
                  "pt-BR": "Tenho um projeto",
                  "en": "I have a project",
                  "es": "Tengo un proyecto"
                },
                "href": "#contato"
              },
              "secondary": {
                "label": {
                  "pt-BR": "Tenho uma vaga",
                  "en": "I have a role",
                  "es": "Tengo una vacante"
                },
                "href": "#contato"
              }
            }
          },
          {
            "type": "contato",
            "fields": {
              "anchor": "contato",
              "title": {
                "pt-BR": "Contato",
                "en": "Contact",
                "es": "Contacto"
              },
              "mode": "wizard",
              "showChannels": true
            }
          }
        ]
      },
      {
        "path": "/sobre",
        "title": {
          "pt-BR": "Sobre",
          "en": "About",
          "es": "Sobre mí"
        },
        "blocks": [
          {
            "type": "texto",
            "fields": {
              "title": {
                "pt-BR": "Sobre mim",
                "en": "About me",
                "es": "Sobre mí"
              },
              "body": {
                "pt-BR": "<p>Sua trajetória profissional em poucos parágrafos.</p>",
                "en": "<p>Your professional story in a few paragraphs.</p>",
                "es": "<p>Tu trayectoria profesional en pocos párrafos.</p>"
              }
            }
          },
          {
            "type": "lista-itens",
            "fields": {
              "title": {
                "pt-BR": "Princípios de trabalho",
                "en": "How I work",
                "es": "Principios de trabajo"
              },
              "numbered": true,
              "items": [
                {
                  "title": {
                    "pt-BR": "Entender antes de fazer",
                    "en": "Understand before doing",
                    "es": "Entender antes de hacer"
                  },
                  "body": {
                    "pt-BR": "Começo ouvindo o problema.",
                    "en": "I start by listening to the problem.",
                    "es": "Empiezo escuchando el problema."
                  }
                },
                {
                  "title": {
                    "pt-BR": "Entregar em partes",
                    "en": "Deliver in small steps",
                    "es": "Entregar por partes"
                  },
                  "body": {
                    "pt-BR": "Ciclos curtos, com feedback.",
                    "en": "Short cycles, with feedback.",
                    "es": "Ciclos cortos, con retroalimentación."
                  }
                }
              ]
            }
          },
          {
            "type": "texto",
            "fields": {
              "title": {
                "pt-BR": "Fora do trabalho",
                "en": "Outside of work",
                "es": "Fuera del trabajo"
              },
              "body": {
                "pt-BR": "<p>O que você gosta de fazer quando não está trabalhando.</p>",
                "en": "<p>What you like to do when you are not working.</p>",
                "es": "<p>Lo que te gusta hacer cuando no trabajas.</p>"
              }
            },
            "variant": "pessoal"
          },
          {
            "type": "galeria",
            "fields": {
              "title": {
                "pt-BR": "Meu dia a dia",
                "en": "My day to day",
                "es": "Mi día a día"
              }
            }
          },
          {
            "type": "faq",
            "fields": {
              "title": {
                "pt-BR": "Perguntas frequentes",
                "en": "Frequently asked questions",
                "es": "Preguntas frecuentes"
              }
            }
          }
        ]
      },
      {
        "path": "/curriculo",
        "title": {
          "pt-BR": "Currículo",
          "en": "Résumé",
          "es": "Currículum"
        },
        "blocks": [
          {
            "type": "hero",
            "variant": "pagina",
            "fields": {
              "title": {
                "pt-BR": "Currículo",
                "en": "Résumé",
                "es": "Currículum"
              },
              "subtitle": {
                "pt-BR": "Onde trabalhei, o que estudei e com o que trabalho.",
                "en": "Where I've worked, what I studied and what I work with.",
                "es": "Dónde trabajé, qué estudié y con qué trabajo."
              }
            }
          },
          {
            "type": "texto",
            "fields": {
              "body": {
                "pt-BR": "<p>Um parágrafo sobre você: o que faz, onde, e um ou dois resultados com <strong>números</strong>.</p>",
                "en": "<p>One paragraph about you: what you do, where, and one or two results with <strong>numbers</strong>.</p>",
                "es": "<p>Un párrafo sobre ti: qué haces, dónde, y uno o dos resultados con <strong>números</strong>.</p>"
              }
            }
          },
          {
            "type": "numeros",
            "fields": {
              "items": [
                {
                  "value": "8+",
                  "label": {
                    "pt-BR": "anos de experiência",
                    "en": "years of experience",
                    "es": "años de experiencia"
                  }
                },
                {
                  "value": "40",
                  "label": {
                    "pt-BR": "projetos entregues",
                    "en": "projects delivered",
                    "es": "proyectos entregados"
                  }
                },
                {
                  "value": "15",
                  "label": {
                    "pt-BR": "clientes atendidos",
                    "en": "clients served",
                    "es": "clientes atendidos"
                  }
                }
              ]
            }
          },
          {
            "type": "curriculo",
            "fields": {
              "showDownload": true
            }
          }
        ]
      },
      {
        "path": "/portfolio",
        "title": {
          "pt-BR": "Projetos",
          "en": "Projects",
          "es": "Proyectos"
        },
        "blocks": [
          {
            "type": "hero",
            "variant": "pagina",
            "fields": {
              "title": {
                "pt-BR": "Projetos",
                "en": "Projects",
                "es": "Proyectos"
              },
              "subtitle": {
                "pt-BR": "Uma seleção do que já fiz.",
                "en": "A selection of what I've done.",
                "es": "Una selección de lo que he hecho."
              }
            }
          },
          {
            "type": "cases",
            "source": {
              "collection": "projects",
              "sort": "order"
            },
            "fields": {},
            "variant": "pagina"
          }
        ]
      },
      {
        "path": "/blog",
        "title": {
          "pt-BR": "Blog",
          "en": "Blog",
          "es": "Blog"
        },
        "blocks": [
          {
            "type": "hero",
            "variant": "pagina",
            "fields": {
              "title": {
                "pt-BR": "Blog",
                "en": "Blog",
                "es": "Blog"
              },
              "subtitle": {
                "pt-BR": "Textos sobre o que aprendo e faço.",
                "en": "Writing about what I learn and do.",
                "es": "Textos sobre lo que aprendo y hago."
              }
            }
          },
          {
            "type": "posts-recentes",
            "source": {
              "collection": "posts",
              "sort": "recent"
            },
            "fields": {
              "showTagFilter": true,
              "showSearch": true,
              "showFeatured": true
            }
          }
        ]
      },
      {
        "path": "/depoimentos",
        "title": {
          "pt-BR": "Depoimentos",
          "en": "Testimonials",
          "es": "Testimonios"
        },
        "blocks": [
          {
            "type": "hero",
            "variant": "pagina",
            "fields": {
              "title": {
                "pt-BR": "Depoimentos",
                "en": "Testimonials",
                "es": "Testimonios"
              },
              "subtitle": {
                "pt-BR": "O que as pessoas dizem sobre trabalhar comigo.",
                "en": "What people say about working with me.",
                "es": "Lo que dice la gente sobre trabajar conmigo."
              }
            }
          },
          {
            "type": "depoimentos",
            "source": {
              "collection": "testimonials",
              "sort": "order"
            },
            "fields": {
              "allowSubmission": true
            },
            "variant": "categorias"
          }
        ]
      },
      {
        "path": "/privacidade",
        "title": {
          "pt-BR": "Política de privacidade",
          "en": "Privacy policy",
          "es": "Política de privacidad"
        },
        "blocks": [
          {
            "type": "texto",
            "fields": {
              "title": {
                "pt-BR": "Política de privacidade",
                "en": "Privacy policy",
                "es": "Política de privacidad"
              },
              "body": {
                "pt-BR": "<p>Esta página explica quais dados pessoais este site coleta, por quê e por quanto tempo, conforme a Lei Geral de Proteção de Dados (LGPD).</p><h3>Dados que você nos envia</h3><p>Nome, e-mail e a mensagem que você escreve nos formulários de contato e de depoimento. Usamos esses dados só para responder a você e, no caso do depoimento, para exibi-lo no site depois da sua autorização.</p><h3>Seus direitos</h3><p>Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento pelo e-mail de contato deste site.</p>",
                "en": "<p>This page explains which personal data this site collects, why, and for how long, in line with Brazil's General Data Protection Law (LGPD).</p><h3>Data you send us</h3><p>Name, email and the message you write in the contact and testimonial forms. We use it only to reply to you and, for testimonials, to display them on the site once you authorize it.</p><h3>Your rights</h3><p>You can ask for access, correction or deletion of your data at any time through this site's contact email.</p>",
                "es": "<p>Esta página explica qué datos personales recoge este sitio, por qué y por cuánto tiempo, conforme a la Ley General de Protección de Datos de Brasil (LGPD).</p><h3>Datos que nos envías</h3><p>Nombre, correo y el mensaje que escribes en los formularios de contacto y de testimonio. Los usamos solo para responderte y, en el caso del testimonio, para mostrarlo en el sitio con tu autorización.</p><h3>Tus derechos</h3><p>Puedes pedir acceso, corrección o eliminación de tus datos en cualquier momento mediante el correo de contacto de este sitio.</p>"
              }
            }
          }
        ]
      }
    ]
  },
  "source": "tema"
};
