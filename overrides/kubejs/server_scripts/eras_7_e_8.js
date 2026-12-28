// As ligações das eras 7 (End) e 8 (a mesa 9x9), até a peça que encerra o pack.
ServerEvents.recipes(event => {
  const parte = x => x.startsWith('#') ? { tag: x.slice(1) } : { item: x }
  const grade = (tipo, extra, saida, desenho, chave, id) => event.custom(Object.assign({
    type: tipo,
    pattern: desenho,
    key: Object.fromEntries(Object.entries(chave).map(([letra, x]) => [letra, parte(x)])),
    result: { id: saida, count: 1 }
  }, extra)).id(id)
  const sete = (saida, desenho, chave, id) => grade('extendedcrafting:shaped_table', {}, saida, desenho, chave, id)
  const nove = (saida, desenho, chave, id) => grade('avaritia:shaped_table', { tier: 4 }, saida, desenho, chave, id)

  // --- Era 7. Couro e sopro do dragão, concha de shulker e o núcleo do Draconic.
  event.shaped('ninegates:end_core', ['SCS', 'KOK', 'BCB'], {
    S: 'minecraft:shulker_shell',
    C: 'draconicevolution:draconium_core',
    K: 'irons_spellbooks:dragonskin',
    B: 'minecraft:dragon_breath',
    O: 'ninegates:otherside_core'
  }).id('ninegates:nucleo_end')

  // A fusão é a porta de tudo o que é forte no Draconic.
  event.remove({ id: 'draconicevolution:machines/crafting_core' })
  event.shaped('draconicevolution:crafting_core', ['LDL', 'DND', 'LDL'], {
    L: '#c:storage_blocks/lapis',
    D: '#c:gems/diamond',
    N: 'ninegates:end_core'
  }).id('ninegates:nucleo_de_fusao')

  // O terceiro livro do Ars, com o núcleo no lugar da estrela do Nether.
  event.remove({ id: 'ars_nouveau:archmage_book_upgrade' })
  event.custom({
    type: 'ars_nouveau:book_upgrade',
    ingredients: [
      { item: 'ars_nouveau:apprentice_spell_book' },
      { tag: 'c:ender_pearls' }, { tag: 'c:ender_pearls' }, { tag: 'c:ender_pearls' },
      { tag: 'c:gems/emerald' }, { tag: 'c:gems/emerald' },
      { item: 'minecraft:totem_of_undying' },
      { item: 'ars_nouveau:wilden_tribute' },
      { item: 'ninegates:end_core' }
    ],
    result: { count: 1, id: 'ars_nouveau:archmage_spell_book' }
  }).id('ninegates:livro_arquimago')

  // --- Era 7 → 8. A manopla do Ender Guardian, dracônio desperto e o tributo da Quimera.
  sete('ninegates:final_seal', ['DDDWDDD', 'DKAKAKD', 'DANHXAD', 'WEHGHEW', 'DAXHNAD', 'DKAKAKD', 'DDDWDDD'], {
    G: 'cataclysm:gauntlet_of_guard',
    N: 'ninegates:end_core',
    X: 'draconicevolution:awakened_core',
    A: 'draconicevolution:awakened_draconium_ingot',
    W: 'draconicevolution:wyvern_core',
    E: 'ars_nouveau:wilden_tribute',
    K: 'irons_spellbooks:dragonskin',
    H: 'minecraft:end_crystal',
    D: 'draconicevolution:draconium_ingot'
  }, 'ninegates:selo_final')

  // --- Era 8. A mesa 9x9. A receita do Avaritia pedia o ovo do dragão, que só existe um por mundo.
  event.remove({ id: 'avaritia:extreme_crafting_table' })
  sete('avaritia:extreme_crafting_table', ['LLLMLLL', 'LTSCSTL', 'LSXXXSL', 'MCXNXCM', 'LSXXXSL', 'LTSCSTL', 'LLLMLLL'], {
    N: 'ninegates:end_core',
    M: 'avaritia:crystal_matrix_ingot',
    T: 'avaritia:double_compressed_crafting_table',
    S: 'minecraft:netherite_ingot',
    C: 'extendedcrafting:ultimate_catalyst',
    X: 'extendedcrafting:ultimate_component',
    L: 'avaritia:diamond_lattice'
  }, 'ninegates:mesa_9x9')

  // O Infinito pede caos, e caos só tem quem venceu o Chaos Guardian: as armas dele fariam da luta um passeio.
  // Em troca, leva dois catalisadores em vez de onze.
  event.remove({ id: 'avaritia:infinity_ingot' })
  nove('avaritia:infinity_ingot', ['NNNNNNNNN', 'NC  X  CN', 'N CCHCC N', 'NC  X  CN', 'NNNNNNNNN'], {
    N: 'avaritia:neutron_ingot',
    C: 'avaritia:crystal_matrix_ingot',
    X: 'avaritia:infinity_catalyst',
    H: 'draconicevolution:medium_chaos_frag'
  }, 'ninegates:infinito')

  // --- O fim. Um troféu de cada chefe, um núcleo de cada era e o caos no centro.
  nove('ninegates:gate_heart', ['NNNNINNNN', 'N a T b N', 'N E   U N', 'N c M d N', 'N  MHM  N', 'N e M f N', 'N A   O N', 'N g D h N', 'NNNNINNNN'], {
    N: 'avaritia:neutron_ingot',
    I: 'avaritia:infinity_ingot',
    M: 'avaritia:crystal_matrix_ingot',
    H: 'draconicevolution:chaos_shard',
    a: 'mowziesmobs:wrought_helmet',
    b: 'twilightforest:hydra_trophy',
    c: 'cataclysm:monstrous_horn',
    d: 'ninegates:guardian_trophy',
    e: 'aether:sun_altar',
    f: 'cataclysm:remnant_skull',
    g: 'cataclysm:gauntlet_of_guard',
    h: 'draconicevolution:dragon_heart',
    T: 'ninegates:twilight_core',
    E: 'ninegates:nether_core',
    U: 'ninegates:undergarden_core',
    A: 'ninegates:aether_core',
    O: 'ninegates:otherside_core',
    D: 'ninegates:end_core'
  }, 'ninegates:coracao_dos_nove_portoes')

  // --- A esfera em volta do sol. O mod a faz de vidro, cobre e ferro: aqui ela é obra da era 8.
  for (const nome of ['solar_sail', 'beam', 'em_railejector_controller', 'ray_receiver_controller']) event.remove({ id: `dysoncubeproject:${nome}` })
  event.shaped('4x dysoncubeproject:solar_sail', ['GDG', 'GCG', 'LCL'], {
    G: '#c:glass_panes/colorless',
    D: 'draconicevolution:draconium_ingot',
    C: '#c:ingots/copper',
    L: '#c:gems/lapis'
  }).id('ninegates:vela_solar')
  event.shaped('2x dysoncubeproject:beam', ['NIN', 'BIB', 'NIN'], {
    N: '#c:nuggets/iron',
    I: '#c:storage_blocks/steel',
    B: 'minecraft:iron_bars'
  }).id('ninegates:viga_da_esfera')
  event.shaped('dysoncubeproject:em_railejector_controller', ['WRB', 'RCB', 'SSS'], {
    W: 'draconicevolution:wyvern_core',
    R: '#c:dusts/redstone',
    B: 'dysoncubeproject:beam',
    C: '#c:storage_blocks/copper',
    S: 'minecraft:smooth_stone_slab'
  }).id('ninegates:lancador_da_esfera')
  event.shaped('dysoncubeproject:ray_receiver_controller', ['VVV', 'SBS', 'IAI'], {
    V: 'dysoncubeproject:solar_sail',
    S: 'minecraft:smooth_stone_slab',
    B: 'dysoncubeproject:beam',
    I: '#c:storage_blocks/iron',
    A: 'draconicevolution:awakened_core'
  }).id('ninegates:receptor_da_esfera')
})
