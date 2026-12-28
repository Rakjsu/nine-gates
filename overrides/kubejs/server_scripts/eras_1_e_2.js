// As ligações das duas primeiras eras. Cada selo e cada núcleo junta um troféu ou material do lugar, uma peça de máquina e uma de
// magia. tools/verifica.py prova que tudo aqui dá para fazer na era certa.
ServerEvents.recipes(event => {
  // --- Era 1 → 2. O elmo do Ferrous Wroughtnaut, duas prensas do Create e gemas de Source do Ars.
  event.shaped('ninegates:twilight_seal', ['GPG', 'CEC', 'GPG'], {
    E: 'mowziesmobs:wrought_helmet',
    P: 'create:mechanical_press',
    C: 'create:andesite_casing',
    G: 'ars_nouveau:source_gem'
  }).id('ninegates:selo_crepusculo')

  // --- Era 2: a peça que abre o resto dela. Pede a Naga, o primeiro chefe da floresta.
  event.shaped('ninegates:twilight_core', ['NIN', 'CSC', 'NIN'], {
    N: 'twilightforest:naga_scale',
    I: 'twilightforest:ironwood_ingot',
    C: 'create:large_cogwheel',
    S: 'ars_nouveau:source_gem_block'
  }).id('ninegates:nucleo_crepusculo')

  // O latão pede calor, e o calor do Create vem do blaze, que só existe na era 3. Aqui quem acende é o núcleo.
  event.shapeless('create:blaze_burner', ['create:empty_blaze_burner', 'ninegates:twilight_core', '4x twilightforest:torchberries'])
    .id('ninegates:queimador')

  // O tubo de elétrons pede quartzo, que é do Nether. As rodas de triturar o tiram do diorito, mas pedem tubo de elétrons. O moinho
  // simples quebra esse círculo: rende pouco, e quem quiser muito quartzo espera a era 3.
  event.custom({
    type: 'create:milling',
    ingredients: [{ item: 'minecraft:diorite' }],
    processing_time: 200,
    results: [{ id: 'minecraft:quartz', chance: 0.2 }, { id: 'minecraft:gravel', chance: 0.5 }]
  }).id('ninegates:quartzo_do_diorito')

  // O segundo livro do Ars pedia duas varas de blaze, pelo mesmo motivo.
  event.remove({ id: 'ars_nouveau:apprentice_book_upgrade' })
  event.custom({
    type: 'ars_nouveau:book_upgrade',
    ingredients: [
      { item: 'ars_nouveau:novice_spell_book' },
      { tag: 'c:obsidians' }, { tag: 'c:obsidians' },
      { tag: 'c:gems/diamond' }, { tag: 'c:gems/diamond' }, { tag: 'c:gems/diamond' },
      { item: 'ninegates:twilight_core' }
    ],
    result: { count: 1, id: 'ars_nouveau:apprentice_spell_book' }
  }).id('ninegates:livro_aprendiz')

  // --- Era 2 → 3. O troféu da Hydra, mecanismos de precisão e essência do Ars.
  event.shaped('ninegates:nether_seal', ['MPM', 'PTP', 'MPM'], {
    T: 'twilightforest:hydra_trophy',
    P: 'create:precision_mechanism',
    M: 'ars_nouveau:manipulation_essence'
  }).id('ninegates:selo_nether')
})
