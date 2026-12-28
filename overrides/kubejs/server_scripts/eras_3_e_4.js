// As ligações das eras 3 (Nether) e 4 (Undergarden). Os selos são feitos na mesa 5x5, que o Núcleo do Nether abre.
ServerEvents.recipes(event => {
  const parte = x => x.startsWith('#') ? { tag: x.slice(1) } : { item: x }
  const mesa = (saida, desenho, chave, id) => event.custom({
    type: 'extendedcrafting:shaped_table',
    pattern: desenho,
    key: Object.fromEntries(Object.entries(chave).map(([letra, x]) => [letra, parte(x)])),
    result: { id: saida, count: 1 }
  }).id(id)

  // --- Era 3. O núcleo só pede o que se alcança ao entrar: blaze, aço do Immersive Engineering e a gema do Occultism.
  event.shaped('ninegates:nether_core', ['BSB', 'GTG', 'BSB'], {
    B: 'minecraft:blaze_rod',
    S: '#c:ingots/steel',
    G: 'occultism:spirit_attuned_gem',
    T: 'ninegates:twilight_core'
  }).id('ninegates:nucleo_nether')

  event.remove({ id: 'extendedcrafting:advanced_table' })
  event.shaped('extendedcrafting:advanced_table', ['BNB', 'CIC', 'BSB'], {
    B: 'extendedcrafting:advanced_component',
    N: 'ninegates:nether_core',
    C: ['extendedcrafting:basic_table', 'extendedcrafting:basic_auto_table'],
    I: '#c:storage_blocks/gold',
    S: 'extendedcrafting:black_iron_slate'
  }).id('ninegates:mesa_5x5')

  // A bancada do engenheiro faz os componentes eletrônicos, e sem eles não há forno a arco nem triturador.
  event.remove({ id: 'immersiveengineering:crafting/craftingtable' })
  event.shaped('immersiveengineering:craftingtable', ['SSS', 'RNR', 'RCR'], {
    S: '#immersiveengineering:treated_wood_slab',
    R: '#c:rods/treated_wood',
    N: 'ninegates:nether_core',
    C: 'minecraft:crafting_table'
  }).id('ninegates:bancada_do_engenheiro')

  // O giz roxo está em todo ritual de fabricação. Pedia pó de pedra do End, que é da era 7.
  event.remove({ id: 'occultism:crafting/chalk_purple_impure' })
  event.shapeless('occultism:chalk_purple_impure', ['occultism:chalk_white_impure', 'ninegates:nether_core', '2x #c:dusts/obsidian'])
    .id('ninegates:giz_roxo')

  // --- Era 3 → 4. O chifre da Netherite Monstrosity, eletrônica e a matriz do djinni.
  mesa('ninegates:undergarden_seal', ['PPEPP', 'PNDXP', 'EDHDE', 'PXDNP', 'PPEPP'], {
    H: 'cataclysm:monstrous_horn',
    N: 'ninegates:nether_core',
    E: 'immersiveengineering:component_electronic_adv',
    D: 'occultism:dimensional_matrix',
    X: 'minecraft:netherite_ingot',
    P: '#c:plates/steel'
  }, 'ninegates:selo_undergarden')

  // --- Era 4. Cristais e aço gelado do lugar, circuito do Mekanism e mercúrio do Theurgy.
  event.shaped('ninegates:undergarden_core', ['RMR', 'TNT', 'FMF'], {
    R: 'undergarden:regalium_crystal',
    F: 'undergarden:froststeel_ingot',
    M: 'mekanism:basic_control_circuit',
    T: 'theurgy:mercury_crystal',
    N: 'ninegates:nether_core'
  }).id('ninegates:nucleo_undergarden')

  event.remove({ id: 'mekanism:enrichment_chamber' })
  event.shaped('mekanism:enrichment_chamber', ['ACA', 'IXI', 'ANA'], {
    A: '#mekanism:alloys/basic',
    C: '#c:circuits/basic',
    I: '#c:ingots/iron',
    X: 'mekanism:steel_casing',
    N: 'ninegates:undergarden_core'
  }).id('ninegates:camara_de_enriquecimento')

  // A incubadora é o último passo da alquimia: sem ela, sal, enxofre e mercúrio não viram nada.
  event.remove({ id: 'theurgy:crafting/shaped/incubator' })
  event.shaped('theurgy:incubator', ['PSP', 'GNG', 'SCS'], {
    P: '#minecraft:planks',
    S: '#c:stones',
    G: '#c:ingots/gold',
    C: '#c:ingots/copper',
    N: 'ninegates:undergarden_core'
  }).id('ninegates:incubadora')

  // --- Era 4 → 5. O troféu do Forgotten Guardian, circuitos avançados e ouro purificado.
  mesa('ninegates:aether_seal', ['UUCUU', 'UNAKU', 'CAGAC', 'UKANU', 'UUCUU'], {
    G: 'ninegates:guardian_trophy',
    N: 'ninegates:undergarden_core',
    C: 'mekanism:advanced_control_circuit',
    A: 'theurgy:purified_gold',
    K: 'mekanism:alloy_reinforced',
    U: 'undergarden:utherium_crystal'
  }, 'ninegates:selo_aether')
})
