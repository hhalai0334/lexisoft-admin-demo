
const { useState } = React;

const AdminApp = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [screen, setScreen] = useState('dashboard');
  const [editBook, setEditBook] = useState(null);
  const [orderDetail, setOrderDetail] = useState(null);
  const [viewPatron, setViewPatron] = useState(null);

  if (!loggedIn) {
    return <LoginScreen onLogin={() => setLoggedIn(true)} />;
  }

  const nav = (id) => {
    setScreen(id);
    setEditBook(null);
    setOrderDetail(null);
    setViewPatron(null);
  };

  const renderScreen = () => {
    switch (screen) {
      case 'dashboard':
        return <DashboardScreen onNav={nav} />;

      case 'catalogue':
        return <CatalogueScreen
          onNav={nav}
          onAddBook={() => { setEditBook(null); setScreen('addbook'); }}
          onEditBook={(b) => { setEditBook(b); setScreen('addbook'); }}
        />;

      case 'addbook':
        return <AddBookScreen
          onBack={() => setScreen('catalogue')}
          editBook={editBook}
        />;

      case 'bulkimport':
        return <BulkImportScreen onBack={() => setScreen('catalogue')} />;

      case 'inventory':
        return <InventoryScreen />;

      case 'lending':
        return <LendingScreen />;

      case 'orders':
        return (
          <>
            <OrdersScreen onOrderDetail={(o) => setOrderDetail(o)} />
            <OrderDetailDrawer
              order={orderDetail}
              onClose={() => setOrderDetail(null)}
              onRefund={() => setOrderDetail(null)}
            />
          </>
        );

      case 'patrons':
        return (
          <>
            <PatronsScreen onViewPatron={(p) => setViewPatron(p)} />
            <PatronDetailDrawer
              patron={viewPatron}
              onClose={() => setViewPatron(null)}
            />
          </>
        );

      case 'reviews':
        return <ReviewsScreen />;

      case 'content':
        return <ContentScreen />;

      case 'reports':
        return <ReportsScreen />;

      case 'notifications':
        return <NotificationsScreen />;

      case 'settings':
        return <SettingsScreen />;

      case 'activity':
        return <ActivityScreen />;

      default:
        return <DashboardScreen onNav={nav} />;
    }
  };

  return (
    <Layout active={screen} onNav={nav}>
      {renderScreen()}
    </Layout>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<AdminApp />);
