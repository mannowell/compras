import React, { useState, useEffect } from 'react';
import { Typography, Box, Card, CardContent, Grid, Button, Alert } from '@mui/material';
import { Link } from 'react-router-dom';
import ListAltIcon from '@mui/icons-material/ListAlt';
import InventoryIcon from '@mui/icons-material/Inventory';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import db, { Item, Promotion } from '../db';

const Home = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [promotions, setPromotions] = useState<Promotion[]>([]);

  useEffect(() => {
    db.items.toArray().then(setItems);
    db.promotions.toArray().then(setPromotions);
  }, []);

  const activePromotions = promotions.filter(p => new Date(p.validUntil) >= new Date());
  const listItems = items.filter(i => !i.planned && i.market !== 'Estoque');
  const totalList = listItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const stockItems = items.filter(i => i.market === 'Estoque');
  const stockAlerts = stockItems.filter(i => {
    const lowStock = (i.stock ?? 0) < 2;
    let expiring = false;
    if (i.validity) {
      const days = Math.ceil((new Date(i.validity).getTime() - Date.now()) / (1000 * 3600 * 24));
      expiring = days <= 7;
    }
    return lowStock || expiring;
  });

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Olá! 👋
      </Typography>
      <Typography variant="body1" color="textSecondary" gutterBottom>
        O que vamos comprar hoje? Tens {stockAlerts.length} alerta(s) de stock e {activePromotions.length} promoção(ões) ativa(s).
      </Typography>

      {stockAlerts.length > 0 && (
        <Alert severity="warning" style={{ marginBottom: '16px' }}>
          <strong>Atenção ao stock:</strong>{' '}
          {stockAlerts.slice(0, 3).map(a => a.name).join(', ')}
        </Alert>
      )}

      <Grid container spacing={2} style={{ marginTop: '4px' }}>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <ListAltIcon color="primary" fontSize="large" />
              <Typography variant="h5">€ {totalList.toFixed(2)}</Typography>
              <Typography color="textSecondary">Total na lista</Typography>
              <Typography variant="body2">{listItems.length} itens</Typography>
              <Button size="small" component={Link} to="/lista" style={{ marginTop: '8px' }}>
                Abrir lista →
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <InventoryIcon color="secondary" fontSize="large" />
              <Typography variant="h5">{stockItems.length}</Typography>
              <Typography color="textSecondary">Itens em stock</Typography>
              <Typography variant="body2" color={stockAlerts.length > 0 ? 'error' : 'textSecondary'}>
                {stockAlerts.length} alerta(s) de stock
              </Typography>
              <Button size="small" component={Link} to="/estoque" style={{ marginTop: '8px' }}>
                Ver stock →
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <LocalOfferIcon color="warning" fontSize="large" />
              <Typography variant="h5">{activePromotions.length}</Typography>
              <Typography color="textSecondary">Promoções ativas</Typography>
              <Button size="small" component={Link} to="/promocoes" style={{ marginTop: '8px' }}>
                Ver promoções →
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box style={{ marginTop: '24px' }}>
        <Typography variant="h6" gutterBottom>Começar por aqui</Typography>
        <Button variant="contained" color="primary" component={Link} to="/lista" style={{ marginRight: '10px' }}>
          📋 Montar lista de compras
        </Button>
        <Button variant="contained" color="secondary" component={Link} to="/estoque">
          📦 Registar stock
        </Button>
      </Box>
    </Box>
  );
};

export default Home;
