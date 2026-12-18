import db from './db';

// Semear dados de EXEMPLO na primeira utilização (IndexedDB vazio).
// Preços/promoções ilustrativos — não são ofertas reais de mercado.
export async function ensureSeed(): Promise<void> {
  const itemCount = await db.items.count();
  const promoCount = await db.promotions.count();

  if (itemCount > 0 && promoCount > 0) return;

  const now = new Date();
  const addDays = (n: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() + n);
    return d.toISOString().split('T')[0];
  };

  // --- Promoções ativas (válidas 7-14 dias) ---
  if (promoCount === 0) {
    await db.promotions.bulkAdd([
      { name: '[Exemplo] Arroz agulha (1kg)', price: 1.59, market: 'Intermarché', validUntil: addDays(14) },
      { name: '[Exemplo] Café moído (250g)', price: 2.19, market: 'ALDI', validUntil: addDays(10) },
      { name: '[Exemplo] Papel higiénico (4 rolos)', price: 2.99, market: 'Intermarché', validUntil: addDays(7) },
      { name: '[Exemplo] Leite meio-gordo (1L)', price: 0.79, market: 'ALDI', validUntil: addDays(12) },
      { name: '[Exemplo] Azeite virgem extra (500ml)', price: 3.99, market: 'Intermarché', validUntil: addDays(9) },
    ]);
  }

  // --- Stock em casa ---
  if (itemCount === 0) {
    const dateAdded = now.toISOString().split('T')[0];
    await db.items.bulkAdd([
      { name: '[Exemplo] Arroz agulha (1kg)', category: 'Não Perecíveis', quantity: 5, price: 0, market: 'Estoque', isPerishable: false, stock: 5, dateAdded, validity: addDays(180) },
      { name: '[Exemplo] Massa esparguete', category: 'Não Perecíveis', quantity: 3, price: 0, market: 'Estoque', isPerishable: false, stock: 3, dateAdded, validity: addDays(200) },
      { name: '[Exemplo] Atum em lata', category: 'Enlatados', quantity: 2, price: 0, market: 'Estoque', isPerishable: false, stock: 2, dateAdded, validity: addDays(300) },
      { name: '[Exemplo] Café moído (250g)', category: 'Não Perecíveis', quantity: 1, price: 0, market: 'Estoque', isPerishable: false, stock: 1, dateAdded, validity: addDays(60) },
      { name: '[Exemplo] Papel higiénico (4 rolos)', category: 'Não Perecíveis', quantity: 2, price: 0, market: 'Estoque', isPerishable: false, stock: 2, dateAdded, validity: '' },
      { name: '[Exemplo] Azeite virgem extra (500ml)', category: 'Não Perecíveis', quantity: 1, price: 0, market: 'Estoque', isPerishable: false, stock: 1, dateAdded, validity: addDays(5) },
      { name: '[Exemplo] Iogurtes naturais', category: 'Perecíveis', quantity: 4, price: 0, market: 'Estoque', isPerishable: true, stock: 4, dateAdded, validity: addDays(3) },
    ]);
  }
}
