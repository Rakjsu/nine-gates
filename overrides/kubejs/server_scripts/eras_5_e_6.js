// As ligações das eras 5 (Aether) e 6 (Otherside). Os selos são feitos na mesa 7x7, que o Núcleo do Aether abre.
ServerEvents.recipes(event => {
  const parte = x => x.startsWith('#') ? { tag: x.slice(1) } : { item: x }
  const mesa = (saida, desenho, chave, id) => event.custom({
    type: 'extendedcrafting:shaped_table',
    pattern: desenho,
    key: Object.fromEntries(Object.entries(chave).map(([letra, x]) => [letra, parte(x)])),
    result: { id: saida, count: 1 }
  }).id(id)

  // --- Era 5. Pedra e metal do céu, processador do AE2 e metal arcano do Iron's Spells.
  event.shaped('ninegates:aether_core', ['ZPZ', 'AUA', 'GPG'], {
    Z: 'aether:zanite_gemstone',
    P: 'ae2:engineering_processor',
    A: 'irons_spellbooks:arcane_ingot',
    G: 'aether:enchanted_gravitite',
    U: 'ninegates:undergarden_core'
  }).id('ninegates:nucleo_aether')

  event.remove({ id: 'extendedcrafting:elite_table' })
  event.shaped('extendedcrafting:elite_table', ['BNB', 'CIC', 'BSB'], {
    B: 'extendedcrafting:elite_component',
    N: 'ninegates:aether_core',
    C: ['extendedcrafting:advanced_table', 'extendedcrafting:advanced_auto_table'],
    I: '#c:storage_blocks/diamond',
    S: 'extendedcrafting:black_iron_slate'
  }).id('ninegates:mesa_7x7')

  // Guardar e pedir itens é livre na era 5. Fabricar sob pedido começa aqui: sem este terminal não se grava padrão nenhum.
  event.remove({ id: 'ae2:network/parts/terminals_pattern_encoding' })
  event.shapeless('ae2:pattern_encoding_terminal', ['ae2:crafting_terminal', 'ae2:engineering_processor', 'ninegates:aether_core'])
    .id('ninegates:terminal_de_padroes')

  // A bigorna arcana junta pergaminhos e melhora os feitiços.
  event.remove({ id: 'irons_spellbooks:arcane_anvil' })
  event.shaped('irons_spellbooks:arcane_anvil', ['AAA', ' N ', 'SVS'], {
    A: 'minecraft:amethyst_block',
    N: 'ninegates:aether_core',
    S: 'minecraft:polished_deepslate',
    V: 'minecraft:anvil'
  }).id('ninegates:bigorna_arcana')

  // --- Era 5 → 6. O altar do Sun Spirit, a rede do AE2 e o metal arcano.
  mesa('ninegates:otherside_seal', ['SSSPSSS', 'SZAPAZS', 'SANGXAS', 'PPGTGPP', 'SAXGNAS', 'SZAPAZS', 'SSSPSSS'], {
    T: 'aether:sun_altar',
    N: 'ninegates:aether_core',
    P: 'ae2:cell_component_4k',
    A: 'irons_spellbooks:arcane_ingot',
    G: 'aether:enchanted_gravitite',
    Z: 'aether:zanite_block',
    X: 'minecraft:netherite_ingot',
    S: 'ae2:smooth_sky_stone_block'
  }, 'ninegates:selo_otherside')

  // --- Era 6. O que os bichos do Otherside soltam, o processador do Oritech e a gema de poder do EvilCraft.
  event.shaped('ninegates:otherside_core', ['RSR', 'EAE', 'OSO'], {
    R: 'deeperdarker:resonarium_plate',
    S: 'deeperdarker:soul_crystal',
    E: 'evilcraft:dark_power_gem',
    O: 'oritech:processing_unit',
    A: 'ninegates:aether_core'
  }).id('ninegates:nucleo_otherside')

  // A forja atômica faz os chips. Pedia composto do End, que é da era 7.
  event.remove({ id: 'oritech:crafting/atomicforge' })
  event.shaped('oritech:atomic_forge_block', ['FSF', 'MNM', 'BBB'], {
    F: 'oritech:flux_gate',
    S: 'oritech:duratium_ingot',
    M: '#c:plates/plastic',
    N: 'ninegates:otherside_core',
    B: '#oritech:plating'
  }).id('ninegates:forja_atomica')

  // O infusor de sangue é a máquina central do EvilCraft.
  event.remove({ id: 'evilcraft:crafting/blood_infusion_core' })
  event.shaped('evilcraft:blood_infusion_core', ['SGS', 'SNS', 'SSS'], {
    S: 'evilcraft:hardened_blood_shard',
    G: 'evilcraft:dark_power_gem',
    N: 'ninegates:otherside_core'
  }).id('ninegates:nucleo_de_infusao')

  // --- Era 6 → 7. O crânio do Ancient Remnant, chips feitos em série e a magia de sangue.
  mesa('ninegates:end_seal', ['DDDIDDD', 'DRGIGRD', 'DGNCXGD', 'IICTCII', 'DGXCNGD', 'DRGIGRD', 'DDDIDDD'], {
    T: 'cataclysm:remnant_skull',
    N: 'ninegates:otherside_core',
    I: 'oritech:super_ai_chip',
    G: 'evilcraft:dark_power_gem',
    C: 'evilcraft:garmonbozia',
    R: 'deeperdarker:resonarium_plate',
    X: 'bigreactors:ludicrite_ingot',
    D: 'oritech:adamant_ingot'
  }, 'ninegates:selo_end')
})
