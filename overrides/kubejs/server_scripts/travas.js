// A trava dos itens segura a mão do jogador. A varinha de construir põe o bloco por conta própria, tirando do inventário: aqui ele
// também espera a era. Os Building Gadgets não dizem que bloco vão pôr, e por isso usam uma lista: data/buildinggadgets2/tags.
const Travas = Java.loadClass('io.github.rakjsu.ninegates.Locks')

NativeEvents.onEvent('net.neoforged.neoforge.event.level.BlockEvent$EntityPlaceEvent', event => {
  const quem = event.getEntity()
  if (!quem || !quem.isPlayer()) return
  // A varinha avisa antes de pôr: o lugar ainda é ar, e o bloco que vem está no outro campo. Barrar só depois gastaria o bloco.
  const posto = event.getPlacedBlock()
  const bloco = posto.isAir() ? event.getPlacedAgainst() : posto
  if (Travas.locked(quem, bloco.getBlock().asItem().getDefaultInstance())) event.setCanceled(true)
})
