// ======================================================
// DETALHES DOS PRODUTOS
// ======================================================
//
// Aqui ficam as descrições individuais dos álbuns.
// A capa será buscada automaticamente pelo adicionarProdutos.js
// usando o artista + álbum.
//
// Se um álbum não tiver uma descrição específica aqui,
// o sistema gera uma descrição automática.
//

const descricoes = {

    // ==================================================
    // 2PAC
    // ==================================================

    "2Pac|Greatest Hits":
        "Coletânea que reúne alguns dos maiores sucessos de 2Pac, passando por diferentes momentos de sua carreira e mostrando sua força como rapper e compositor.",

    "2Pac|All Eyez on Me":
        "Um dos trabalhos mais marcantes de 2Pac, apresentado originalmente como um álbum duplo e conhecido por sua mistura de rap, narrativa urbana e produção da Costa Oeste.",

    "2Pac|R U Still Down? (Remember Me)":
        "Álbum que reúne gravações de diferentes períodos da carreira de 2Pac, explorando temas pessoais, sociais e a realidade das ruas.",

    "2Pac|Strictly 4 My N.I.G.G.A.Z...":
        "Segundo álbum de estúdio de 2Pac, marcado por sua energia característica e por letras que abordam a vida nas ruas, questões sociais e sua identidade.",

    "2Pac|The Don Killuminati: The 7 Day Theory":
        "Álbum lançado sob o nome Makaveli, conhecido por sua atmosfera mais sombria, letras intensas e produção característica do período final da carreira de 2Pac.",


    // ==================================================
    // ABBA
    // ==================================================

    "ABBA|Super Trouper":
        "Álbum de 1980 que apresenta alguns dos grandes sucessos do ABBA, combinando pop melódico, harmonias vocais e produções características da banda.",

    "ABBA|Arrival":
        "Um dos álbuns mais conhecidos do ABBA, reunindo clássicos do pop dos anos 1970 e consolidando a sonoridade característica do grupo.",

    "ABBA|Voulez-Vous":
        "Álbum que incorpora elementos da música disco à sonoridade pop do ABBA, criando uma coleção dançante e marcante do final dos anos 1970.",

    "ABBA|ABBA":
        "Terceiro álbum de estúdio do grupo sueco, representando uma fase importante na construção da identidade pop que marcaria a carreira do ABBA.",

    "ABBA|The Album":
        "Trabalho que combina o pop característico do ABBA com composições mais elaboradas e algumas das canções mais lembradas da banda.",

    "ABBA|Waterloo":
        "Álbum que marcou uma etapa decisiva na carreira do ABBA, trazendo a música que deu ao grupo grande destaque internacional.",


    // ==================================================
    // ALICE IN CHAINS
    // ==================================================

    "Alice In Chains|Dirt":
        "Um dos trabalhos mais importantes do Alice in Chains, marcado por riffs pesados, atmosfera sombria e letras introspectivas.",

    "Alice In Chains|Facelift":
        "Álbum de estreia do Alice in Chains, combinando elementos do hard rock e do grunge com vocais marcantes e guitarras pesadas.",

    "Alice In Chains|Jar of Flies":
        "EP conhecido por sua atmosfera melancólica e por explorar uma abordagem mais acústica e introspectiva da banda.",

    "Alice In Chains|Alice in Chains":
        "Álbum homônimo que apresenta uma sonoridade pesada e sombria, com forte presença de guitarras e vocais característicos da banda.",

    "Alice In Chains|Unplugged":
        "Registro acústico que apresenta versões mais intimistas das músicas do Alice in Chains, destacando a força das composições.",


    // ==================================================
    // THE BEATLES
    // ==================================================

    "The Beatles|Abbey Road":
        "Um dos álbuns mais celebrados dos Beatles, conhecido por suas composições marcantes, produção sofisticada e pela famosa sequência final de músicas.",

    "The Beatles|Sgt. Pepper's Lonely Hearts Club Band":
        "Álbum conceitual que marcou uma importante transformação artística dos Beatles, explorando novas possibilidades de composição e produção.",

    "The Beatles|Revolver":
        "Trabalho que mostra os Beatles experimentando diferentes estilos, técnicas de estúdio e novas possibilidades sonoras.",

    "The Beatles|Rubber Soul":
        "Álbum que representa uma fase de amadurecimento artístico dos Beatles, combinando folk, rock e letras mais introspectivas.",

    "The Beatles|The Beatles":
        "Também conhecido como White Album, apresenta uma grande variedade de estilos e reúne algumas das composições mais marcantes da fase final dos Beatles.",

    "The Beatles|Let It Be":
        "Último álbum lançado pelos Beatles, reunindo músicas de diferentes momentos das últimas sessões de gravação do grupo.",


    // ==================================================
    // PINK FLOYD
    // ==================================================

    "Pink Floyd|The Dark Side of the Moon":
        "Álbum conceitual que explora temas como tempo, dinheiro, pressão social e mortalidade através de uma produção sonora cuidadosamente construída.",

    "Pink Floyd|Wish You Were Here":
        "Trabalho marcado por temas de ausência, distância e perda, com uma sonoridade progressiva e algumas das composições mais conhecidas do Pink Floyd.",

    "Pink Floyd|The Wall":
        "Álbum conceitual que acompanha uma narrativa sobre isolamento, trauma e construção de barreiras emocionais.",

    "Pink Floyd|Animals":
        "Álbum conceitual inspirado em uma visão crítica da sociedade, utilizando diferentes animais como metáforas para grupos e comportamentos humanos.",


    // ==================================================
    // NIRVANA
    // ==================================================

    "Nirvana|Nevermind":
        "Álbum que colocou o Nirvana no centro da explosão do grunge, combinando guitarras distorcidas, melodias marcantes e letras introspectivas.",

    "Nirvana|In Utero":
        "Trabalho que apresenta uma sonoridade mais crua e agressiva, mantendo o caráter introspectivo e experimental do Nirvana.",

    "Nirvana|Bleach":
        "Álbum de estreia do Nirvana, marcado por uma sonoridade mais pesada e crua, anterior ao sucesso mundial da banda.",

    "Nirvana|MTV Unplugged in New York":
        "Registro acústico que apresenta uma interpretação mais intimista de músicas do Nirvana e de outras composições escolhidas para a apresentação.",


    // ==================================================
    // METALLICA
    // ==================================================

    "Metallica|Kill 'Em All":
        "Álbum de estreia do Metallica e um dos trabalhos fundamentais para o desenvolvimento do thrash metal.",

    "Metallica|Ride the Lightning":
        "Segundo álbum do Metallica, expandindo a sonoridade da banda com composições mais elaboradas e uma abordagem mais diversificada.",

    "Metallica|Master of Puppets":
        "Um dos trabalhos mais conhecidos do Metallica, combinando riffs complexos, velocidade e temas relacionados ao controle e à dependência.",

    "Metallica|...And Justice for All":
        "Álbum marcado por composições longas, estruturas complexas e uma abordagem mais progressiva dentro do thrash metal.",

    "Metallica|Metallica":
        "Conhecido como Black Album, apresenta uma sonoridade mais acessível sem abandonar o peso característico do Metallica.",


    // ==================================================
    // BLACK SABBATH
    // ==================================================

    "Black Sabbath|Black Sabbath":
        "Álbum de estreia do Black Sabbath, considerado um dos trabalhos fundamentais para o desenvolvimento do heavy metal.",

    "Black Sabbath|Paranoid":
        "Um dos álbuns mais conhecidos do heavy metal, reunindo riffs marcantes e algumas das músicas mais importantes da carreira do Black Sabbath.",

    "Black Sabbath|Master of Reality":
        "Trabalho que aprofunda o som pesado e sombrio do Black Sabbath, com riffs densos e forte influência sobre o metal posterior.",


    // ==================================================
    // IRON MAIDEN
    // ==================================================

    "Iron Maiden|The Number of the Beast":
        "Álbum que consolidou o Iron Maiden como uma das grandes bandas da New Wave of British Heavy Metal, com vocais poderosos e guitarras marcantes.",

    "Iron Maiden|Piece of Mind":
        "Trabalho que mantém a identidade épica do Iron Maiden, combinando narrativas históricas, riffs rápidos e melodias elaboradas.",

    "Iron Maiden|Powerslave":
        "Álbum conhecido por sua atmosfera épica e por explorar temas históricos e mitológicos através do heavy metal.",


    // ==================================================
    // LED ZEPPELIN
    // ==================================================

    "Led Zeppelin|Led Zeppelin":
        "Álbum de estreia que apresenta a mistura de blues, rock pesado e experimentação que se tornaria característica do Led Zeppelin.",

    "Led Zeppelin|Led Zeppelin II":
        "Segundo álbum da banda, marcado por riffs poderosos e uma combinação de blues e hard rock que influenciou gerações.",

    "Led Zeppelin|Led Zeppelin IV":
        "Um dos trabalhos mais conhecidos do Led Zeppelin, reunindo diferentes influências e algumas das músicas mais famosas da banda.",

    "Led Zeppelin|Physical Graffiti":
        "Álbum duplo que reúne diferentes momentos e estilos do Led Zeppelin, explorando blues, rock, folk e experimentações sonoras.",


    // ==================================================
    // THE ROLLING STONES
    // ==================================================

    "The Rolling Stones|Let It Bleed":
        "Álbum que combina blues, rock e elementos country, representando uma fase importante da evolução musical dos Rolling Stones.",

    "The Rolling Stones|Sticky Fingers":
        "Trabalho conhecido por sua mistura de blues, rock e soul, além de apresentar algumas das composições mais marcantes dos Rolling Stones.",

    "The Rolling Stones|Exile on Main St.":
        "Álbum duplo com uma sonoridade ampla e influenciada por blues, rock, country e gospel.",


    // ==================================================
    // THE DOORS
    // ==================================================

    "The Doors|The Doors":
        "Álbum de estreia que apresenta a combinação de rock psicodélico, blues e a presença vocal característica de Jim Morrison.",

    "The Doors|Strange Days":
        "Segundo álbum do The Doors, explorando atmosferas psicodélicas, letras surrealistas e diferentes texturas sonoras.",

    "The Doors|L.A. Woman":
        "Um dos trabalhos finais do The Doors, marcado por uma forte influência do blues e por uma sonoridade mais crua.",


    // ==================================================
    // DAVID BOWIE
    // ==================================================

    "David Bowie|The Rise and Fall of Ziggy Stardust and the Spiders from Mars":
        "Álbum conceitual que apresenta o personagem Ziggy Stardust e combina glam rock, ficção e uma estética marcante.",

    "David Bowie|Hunky Dory":
        "Trabalho que mostra Bowie explorando diferentes estilos e personagens, com composições sofisticadas e forte identidade artística.",


    // ==================================================
    // THE CLASH
    // ==================================================

    "The Clash|London Calling":
        "Álbum que amplia os limites do punk ao incorporar reggae, ska, rockabilly e outros estilos, criando uma das obras mais diversas da banda.",


    // ==================================================
    // THE CURE
    // ==================================================

    "The Cure|Disintegration":
        "Álbum marcado por atmosferas melancólicas, sintetizadores e guitarras envolventes, representando uma fase importante da sonoridade do The Cure.",


    // ==================================================
    // JOY DIVISION
    // ==================================================

    "Joy Division|Unknown Pleasures":
        "Álbum de estreia conhecido por sua atmosfera sombria, baixo marcante e abordagem experimental que influenciou o pós-punk.",


    // ==================================================
    // R.E.M.
    // ==================================================

    "R.E.M.|Automatic for the People":
        "Trabalho introspectivo que combina rock alternativo, arranjos acústicos e letras sobre temas pessoais e sociais.",


    // ==================================================
    // THE STROKES
    // ==================================================

    "The Strokes|Is This It":
        "Álbum de estreia que ajudou a renovar o rock de garagem no início dos anos 2000, com guitarras diretas e produção enxuta.",


    // ==================================================
    // THE WHITE STRIPES
    // ==================================================

    "The White Stripes|Elephant":
        "Álbum que combina blues, garage rock e riffs marcantes, apresentando uma das fases mais conhecidas da dupla.",


    // ==================================================
    // U2
    // ==================================================

    "U2|The Joshua Tree":
        "Álbum que combina rock e elementos de música americana, com letras que abordam questões sociais, políticas e espirituais.",


    // ==================================================
    // GREEN DAY
    // ==================================================

    "Green Day|Dookie":
        "Álbum que levou o Green Day a um grande público, combinando punk rock, melodias acessíveis e letras sobre juventude e cotidiano.",

    "Green Day|American Idiot":
        "Álbum conceitual que apresenta uma narrativa sobre juventude, alienação e sociedade através de uma abordagem mais ambiciosa do punk rock.",


    // ==================================================
    // BLINK-182
    // ==================================================

    "blink-182|Enema of the State":
        "Álbum que consolidou o blink-182 no pop punk, combinando músicas rápidas, melodias pegajosas e letras bem-humoradas.",


    // ==================================================
    // JAZZ
    // ==================================================

    "Miles Davis|Kind of Blue":
        "Um dos álbuns mais influentes do jazz, conhecido por sua abordagem modal, improvisações e performances marcantes.",

    "Miles Davis|Bitches Brew":
        "Álbum experimental que mistura jazz, rock e elementos elétricos, sendo uma obra importante do jazz fusion.",

    "Dave Brubeck|Time Out":
        "Álbum conhecido por explorar diferentes compassos e estruturas rítmicas, combinando experimentação com melodias acessíveis.",

    "John Coltrane|A Love Supreme":
        "Suíte em quatro partes que apresenta uma abordagem espiritual e profundamente expressiva do jazz de John Coltrane.",

    "John Coltrane|Blue Train":
        "Um dos trabalhos mais conhecidos de John Coltrane, combinando hard bop, improvisação e performances marcantes.",

    "Charles Mingus|Mingus Ah Um":
        "Álbum que combina composição sofisticada, improvisação e diferentes influências do jazz, blues e gospel.",

    "Ella Fitzgerald & Louis Armstrong|Ella and Louis":
        "Colaboração entre duas grandes vozes do jazz, marcada por interpretações de standards e uma atmosfera intimista.",

    "Cannonball Adderley|Somethin' Else":
        "Álbum de hard bop conhecido pelas performances de Cannonball Adderley e Miles Davis e por suas improvisações marcantes.",

    "Herbie Hancock|Head Hunters":
        "Trabalho fundamental do jazz fusion e funk, combinando instrumentos elétricos, grooves e experimentação.",

    "Stan Getz & João Gilberto|Getz/Gilberto":
        "Álbum que ajudou a popularizar a bossa nova internacionalmente através da colaboração entre Stan Getz e João Gilberto.",

    "Sonny Rollins|Saxophone Colossus":
        "Um dos trabalhos mais conhecidos de Sonny Rollins, apresentando improvisações e composições fundamentais do hard bop.",

    "Ornette Coleman|The Shape of Jazz to Come":
        "Álbum que rompeu com algumas estruturas tradicionais do jazz e se tornou uma referência importante para o desenvolvimento do free jazz."
};


// ======================================================
// FUNÇÃO PARA PEGAR A DESCRIÇÃO
// ======================================================

function obterDescricao(artista, album) {

    const chave = `${artista}|${album}`

    if (descricoes[chave]) {
        return descricoes[chave]
    }

    // Descrição automática caso algum produto ainda
    // não tenha sido cadastrado acima.
    return `${album} é um trabalho de ${artista}, lançado em sua respectiva fase da carreira, reunindo características marcantes de sua sonoridade e identidade artística.`
}


const capasManuais = {

    // 2Pac
    "2Pac|All Eyez on Me": "https://coverartarchive.org/release-group/e2621417-9236-36b4-9f9e-376c416dc4b0/front-500",
    "2Pac|Greatest Hits": "../imagens/capas/greatest_hits.jpg",
    "2Pac|The Don Killuminati: The 7 Day Theory": "../imagens/capas/the_don_killuminati.jpg",
    "2Pac|Strictly 4 My N.I.G.G.A.Z...": "../imagens/capas/strictly_4_my_niggaz.jpg",

    // 50 Cent
    "50 Cent|The Massacre": "../imagens/capas/the_massacre.jpg",

    // ABBA
    "ABBA|Super Trouper": "../imagens/capas/super_trouper.jpg",
    "ABBA|Waterloo": "../imagens/capas/waterloo.jpg",
    "ABBA|ABBA": "../imagens/capas/abba.jpg",
    "ABBA|Arrival": "../imagens/capas/arrival.jpg",
    "ABBA|The Album": "../imagens/capas/the_album.jpg",

    // Alice In Chains
    "Alice In Chains|Alice in Chains": "../imagens/capas/alice_in_chains.jpg",
    "Alice In Chains|Unplugged": "../imagens/capas/alice_unplugged.jpg",
    "Alice In Chains|Jar of Flies": "../imagens/capas/jar_of_flies.jpg",
    "Alice In Chains|Facelift": "../imagens/capas/facelift.jpg",

    // Ana Frango Elétrico
    "Ana Frango Elétrico|Mormaço Queima": "../imagens/capas/mormaco_queima.jpg",

    // Beatles
    "The Beatles|A Hard Day’s Night": "../imagens/capas/a_hard_days_night.jpg",
    "The Beatles|The Beatles (White Album)": "../imagens/capas/white_album.jpg",
    "The Beatles|Revolver": "../imagens/capas/revolver.jpg",
    "The Beatles|Sgt. Pepper’s Lonely Hearts Club Band": "../imagens/capas/sgt_peppers.jpg",
    "The Beatles|Abbey Road": "../imagens/capas/abbey_road.jpg",
    "The Beatles|Let It Be": "../imagens/capas/let_it_be.jpg",
    "The Beatles|Please Please Me": "../imagens/capas/please_please_please_me.jpg",
    "The Beatles|Magical Mystery Tour": "../imagens/capas/magical_mystery_tour.jpg",
    "The Beatles|Help!": "../imagens/capas/help.jpg",

    // Black Sabbath
    "Black Sabbath|Black Sabbath": "../imagens/capas/black_sabbath.jpg",
    "Black Sabbath|Paranoid": "../imagens/capas/paranoid.jpg",

    // blink-182
    "blink-182|Enema of the State": "../imagens/capas/enema_of_the_state.jpg",

    // Cazuza
    "Cazuza|Só Se For a Dois": "../imagens/capas/so_se_for_a_dois.jpg",
    "Cazuza|O Tempo Não Para": "../imagens/capas/o_tempo_nao_para.jpg",
    "Cazuza|Ideologia": "../imagens/capas/ideologia.jpg",

    // Cannonball Adderley
    "Cannonball Adderley|Somethin’ Else": "../imagens/capas/somethin_else.jpg",

    // Charles Mingus
    "Charles Mingus|Mingus Ah Um": "../imagens/capas/mingus_ah_um.jpg",

    // Chico Buarque
    "Chico Buarque|Construção": "../imagens/capas/construcao.jpg",
    "Chico Buarque|Meus Caros Amigos": "../imagens/capas/meus_caros_amigos.jpg",

    // Dave Brubeck
    "Dave Brubeck|Time Out": "../imagens/capas/time_out.jpg",

    // Deftones
    "Deftones|Around the Fur": "../imagens/capas/around_the_fur.jpg",
    "Deftones|Diamond Eyes": "../imagens/capas/diamond_eyes.jpg",
    "Deftones|Deftones": "../imagens/capas/deftones.jpg",
    "Deftones|Koi No Yokan": "../imagens/capas/koi_no_yokan.jpg",
    "Deftones|Adrenaline": "../imagens/capas/adrenaline.jpg",

    // Dr. Dre
    "Dr. Dre|Compton": "../imagens/capas/compton.jpg",
    "Dr. Dre|The Chronic": "../imagens/capas/the_chronic.jpg",

    // Ella Fitzgerald & Louis Armstrong
    "Ella Fitzgerald & Louis Armstrong|Ella and Louis": "../imagens/capas/ella_and_louis.jpg",

    // Elis Regina
    "Elis Regina|Falso Brilhante": "../imagens/capas/falso_brilhante.jpg",

    // Fleetwood Mac
    "Fleetwood Mac|Fleetwood Mac": "../imagens/capas/fleetwood_mac.png",
    "Fleetwood Mac|Tusk": "../imagens/capas/tusk.jpg",

    // Gal Costa
    "Gal Costa|Índia": "../imagens/capas/india.jpg",

    // Gorillaz
    "Gorillaz|Plastic Beach": "../imagens/capas/plastic_beach.jpg",
    "Gorillaz|Gorillaz": "../imagens/capas/gorillaz.jpg",
    "Gorillaz|Demon Days": "../imagens/capas/demon_days.jpg",

    // Green Day
    "Green Day|Dookie": "../imagens/capas/dookie.jpg",
    "Green Day|American Idiot": "../imagens/capas/american_idiot.jpg",

    // Herbie Hancock
    "Herbie Hancock|Head Hunters": "../imagens/capas/head_hunters.jpg",

    // Iron Maiden
    "Iron Maiden|Piece of Mind": "../imagens/capas/piece_of_mind.jpg",

    // John Coltrane
    "John Coltrane|A Love Supreme": "../imagens/capas/a_love_supreme.jpg",

    // Jorge Ben Jor
    "Jorge Ben Jor|Ben": "../imagens/capas/ben.jpg",
    "Jorge Ben Jor|Samba Esquema Novo": "../imagens/capas/samba_esquema_novo.jpg",
    "Jorge Ben Jor|A Tábua de Esmeralda": "../imagens/capas/a_tabua_de_esmeralda.jpg",
    "Jorge Ben Jor|África Brasil": "../imagens/capas/africa_brasil.jpg",

    // Lady Gaga
    "Lady Gaga|Born This Way": "../imagens/capas/born_this_way.jpg",

    // Lana Del Rey
    "Lana Del Rey|Honeymoon": "../imagens/capas/honeymoon.jpg",
    "Lana Del Rey|Blue Banisters": "../imagens/capas/blue_banisters.jpg",
    "Lana Del Rey|Norman Fucking Rockwell!": "../imagens/capas/nfr.jpg",
    "Lana Del Rey|Paradise": "../imagens/capas/paradise.jpg",
    "Lana Del Rey|Born to Die": "../imagens/capas/born_to_die.jpg",
    "Lana Del Rey|Chemtrails over the Country Club": "../imagens/capas/cotcc.png",
    "Lana Del Rey|Did you know that there’s a tunnel under Ocean Blvd": "../imagens/capas/did_you_know.jpg",
    "Lana Del Rey|Ultraviolence": "../imagens/capas/ultraviolence.jpg",

    // Led Zeppelin
    "Led Zeppelin|Led Zeppelin IV": "../imagens/capas/led_zeppelin_iv.jpg",
    "Led Zeppelin|Physical Graffiti": "../imagens/capas/physical_graffiti.jpg",

    // Legião Urbana
    "Legião Urbana|Que País É Este": "../imagens/capas/que_pais_e_este.jpg",

    // Linkin Park
    "Linkin Park|Meteora": "../imagens/capas/meteora.jpg",
    "Linkin Park|Minutes to Midnight": "../imagens/capas/minutes_to_midnight.jpg",
    "Linkin Park|Hybrid Theory": "../imagens/capas/hybrid_theory.jpg",
    "Linkin Park|Living Things": "../imagens/capas/living_things.jpg",
    "Linkin Park|From Zero": "../imagens/capas/from_zero.jpg",

    // Mac DeMarco
    "Mac DeMarco|This Old Dog": "../imagens/capas/this_old_dog.jpg",
    "Mac DeMarco|2": "../imagens/capas/2.jpg",

    // Masayoshi Takanaka
    "Masayoshi Takanaka|All of Me": "../imagens/capas/all_of_me.jpg",

    // Metallica
    "Metallica|Kill 'Em All": "../imagens/capas/kill_em_all.jpg",
    "Metallica|...And Justice for All": "../imagens/capas/an_justice_for_all.jpg",
    "Metallica|Metallica": "../imagens/capas/metallica.jpg",

    // Miles Davis
    "Miles Davis|Bitches Brew": "../imagens/capas/bitches_brew.jpg",

    // My Bloody Valentine
    "My Bloody Valentine|mbv": "../imagens/capas/mbv.jpg",
    "My Bloody Valentine|Loveless": "../imagens/capas/loveless.jpg",

    // My Chemical Romance
    "My Chemical Romance|I Brought You My Bullets, You Brought Me Your Love": "../imagens/capas/I_Brought_You_My_Bullets,_You_Brought_Me_Your_Love.jpg",

    // Nirvana
    "Nirvana|Nevermind": "../imagens/capas/nevermind.jpg",
    "Nirvana|In Utero": "../imagens/capas/in_utero.jpg",

    // O Rappa
    "O Rappa|Lado B Lado A": "../imagens/capas/ladoB_ladoA.jpg",
    "O Rappa|O Rappa": "../imagens/capas/o_rappa.jpg",
    "O Rappa|Rappa Mundi": "../imagens/capas/rappa_mundi.jpg",

    // Pantera
    "Pantera|Cowboys from Hell": "../imagens/capas/cowboys_from_hell.jpg",
    "Pantera|Vulgar Display of Power": "../imagens/capas/vulgar_display_of_power.jpg",

    // Pearl Jam
    "Pearl Jam|Ten": "../imagens/capas/ten.jpg",
    "Pearl Jam|Vitalogy": "../imagens/capas/vitalogy.jpg",
    "Pearl Jam|Vs.": "../imagens/capas/vs.jpg",

    // Pink Floyd
    "Pink Floyd|Animals": "../imagens/capas/animals.jpg",
    "Pink Floyd|The Dark Side of the Moon": "../imagens/capas/dark_side_of_the_moon.png",
    "Pink Floyd|Wish You Were Here": "../imagens/capas/wish_you_were_here.jpg",
    "Pink Floyd|The Wall": "../imagens/capas/the_wall.jpg",
    "Pink Floyd|Meddle": "../imagens/capas/meddle.jpg",

    // Queen
    "Queen|A Night at the Opera": "../imagens/capas/a_night_at_the_opera.jpg",
    "Queen|Queen": "../imagens/capas/queen.jpg",
    "Queen|A Kind of Magic": "../imagens/capas/a_kind_of_magic.jpg",
    "Queen|The Game": "../imagens/capas/the_game.jpg",
    "Queen|News of the World": "../imagens/capas/news_of_the_world.jpg",
    "Queen|Queen II": "../imagens/capas/queen_II.jpg",

    // Radiohead
    "Radiohead|Amnesiac": "../imagens/capas/amnesiac.jpg",
    "Radiohead|The Bends": "../imagens/capas/the_bends.jpg",
    "Radiohead|Kid A": "../imagens/capas/kidA.jpg",
    "Radiohead|A Moon Shaped Pool": "../imagens/capas/a_moon_shaped_pool.jpg",

    // Rage Against the Machine
    "Rage Against the Machine|Rage Against the Machine": "../imagens/capas/rage_against_the_machine.jpg",

    // Red Hot Chili Peppers
    "Red Hot Chili Peppers|Californication": "../imagens/capas/californication.jpg",
    "Red Hot Chili Peppers|By the Way": "../imagens/capas/by_the_way.jpg",
    "Red Hot Chili Peppers|Mother’s Milk": "../imagens/capas/mothers_milk.jpg",

    // Rita Lee
    "Rita Lee|Rita Lee": "../imagens/capas/rita_lee.jpg",
    "Rita Lee|Build Up": "../imagens/capas/build_up.jpg",
    "Rita Lee|Entradas e Bandeiras": "../imagens/capas/entradas_e_bandeiras.jpg",

    // The Rolling Stones
    "The Rolling Stones|Let It Bleed": "../imagens/capas/let_it_bleed.jpg",
    "The Rolling Stones|Sticky Fingers": "../imagens/capas/sticky_fingers.jpg",

    // Slayer
    "Slayer|Reign in Blood": "../imagens/capas/reign_in_blood.jpg",

    // Slipknot
    "Slipknot|Slipknot": "../imagens/capas/slipknot.jpg",
    "Slipknot|Iowa": "../imagens/capas/iowa.jpg",

    // Slowdive
    "Slowdive|Just for a Day": "../imagens/capas/just_for_a_day.jpg",
    "Slowdive|Souvlaki": "../imagens/capas/souvlaki.jpg",

    // Snoop Dogg
    "Snoop Dogg|Doggystyle": "../imagens/capas/doggystyle.jpg",
    "Snoop Dogg|Tha Doggfather": "../imagens/capas/doggfather.jpg",

    // Stan Getz & João Gilberto
    "Stan Getz & João Gilberto|Getz/Gilberto": "../imagens/capas/getz_gilberto.jpg",

    // Sublime
    "Sublime|Sublime": "../imagens/capas/sublime.jpg",

    // System of a Down
    "System of a Down|Toxicity": "../imagens/capas/toxicity.jpg",
    "System of a Down|Mezmerize": "../imagens/capas/mezmerize.jpg",

    // The Clash
    "The Clash|London Calling": "../imagens/capas/london_calling.jpg",

    // The Cure
    "The Cure|Disintegration": "../imagens/capas/disintegration.jpg",

    // The Doors
    "The Doors|The Doors": "../imagens/capas/the_doors.jpg",
    "The Doors|Strange Days": "../imagens/capas/strange_days.jpg",
    "The Doors|L.A. Woman": "../imagens/capas/la_woman.jpg",

    // The Notorious B.I.G.
    "The Notorious B.I.G.|Ready to Die": "../imagens/capas/ready_to_die.jpg",
    "The Notorious B.I.G.|Born Again": "../imagens/capas/born_again.jpg",

    // The Smiths
    "The Smiths|Strangeways, Here We Come": "../imagens/capas/strangeways_here_we_come.jpg",
    "The Smiths|The Smiths": "../imagens/capas/the_smiths.jpg",
    "The Smiths|Hatful of Hollow": "../imagens/capas/hatful_of_hollow.jpg",
    "The Smiths|Louder Than Bombs": "../imagens/capas/louder_than_bombs.jpg",

    // The Strokes
    "The Strokes|Is This It": "../imagens/capas/is_this_it.jpg",

    // The White Stripes
    "The White Stripes|Elephant": "../imagens/capas/elephant.jpg",

    // Tim Maia
    "Tim Maia|Racional Vol. 2": "../imagens/capas/racional.jpg",
    "Tim Maia|Racional Vol. 1": "../imagens/capas/racional1.jpg",

    // U2
    "U2|The Joshua Tree": "../imagens/capas/the_joshua_tree.png",

    // Vinicius de Moraes
    "Vinicius de Moraes|Vinicius & Odette Lara": "../imagens/capas/vinicius_e_odette_lara.jpg",
    "Vinicius de Moraes|Vinicius & Toquinho": "../imagens/capas/toquinho_vinicius.jpg",
    "Vinicius de Moraes|Vinicius de Moraes": "../imagens/capas/vinicius_de_moraes.jpg",

    // Wallows
    "Wallows|Nothing Happens": "../imagens/capas/nothing_happens.jpg",


    // 50 Cent
    "50 Cent|Curtis": "../imagens/capas/curtis.jpg",

    // Lana Del Rey
    "Lana Del Rey|Lust for Life": "../imagens/capas/lust_for_life.jpg",

    // TV Girl
    "TV Girl|French Exit": "../imagens/capas/french_exit.jpg",
    "TV Girl|Death of a Party Girl": "../imagens/capas/death_of_a_party_girl.png",

    // Alice In Chains
    "Alice In Chains|Dirt": "../imagens/capas/dirt.jpg",

    // Linkin Park
    "Linkin Park|One More Light": "../imagens/capas/one_more_light.jpg",

    // Nirvana
    "Nirvana|MTV Unplugged in New York": "../imagens/capas/mtv_unplugged_in_new_york.jpg",

    // Radiohead
    "Radiohead|OK Computer": "../imagens/capas/ok_computer.jpg",
    "Radiohead|In Rainbows": "../imagens/capas/in_rainbows.webp",

    // Slowdive
    "Slowdive|Slowdive": "../imagens/capas/slowdive_album.jpg",

    // David Bowie
    "David Bowie|The Rise and Fall of Ziggy Stardust and the Spiders from Mars": "../imagens/capas/ziggy_stardust.jpg",

    // Deftones
    "Deftones|White Pony": "../imagens/capas/white_pony.jpg",

    // Black Sabbath
    "Black Sabbath|Master of Reality": "../imagens/capas/master_of_reality.jpg",

    // Skank
    "Skank|Calango": "../imagens/capas/calango.jpg",

    // Toquinho
    "Toquinho|Toquinho": "../imagens/capas/toquinho.jpg",

    // Ana Frango Elétrico
    "Ana Frango Elétrico|Little Electric Chicken Heart": "../imagens/capas/little_electric_chicken_heart.jpg",

    // Milton Nascimento & Lô Borges
    "Milton Nascimento & Lô Borges|Clube da Esquina": "../imagens/capas/clube_da_esquina.jpg",


};


// ======================================================
// ALIASES PARA BUSCA DAS CAPAS
// ======================================================

const aliasesArtistas = {
    "Piny Floyd": "Pink Floyd",
    "Pink Floyd": "Pink Floyd"
}

function obterArtistaParaCapa(artista) {
    return aliasesArtistas[artista] || artista
}

function obterCapaManual(artista, album) {
    const chave = `${artista}|${album}`
    return capasManuais[chave] || null
}


module.exports = {
    obterDescricao,
    obterArtistaParaCapa,
    obterCapaManual
}