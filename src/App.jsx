import { useState } from 'react'

const menuData = {
  'baked-scallops': {
    type: 'pricelist',
    title: 'Baked Scallops',
    subtitle: 'Baked Cheesy Garlic Scallop',
    image: '/Images/BakedScal.jpg',
    pricelist: [
      { qty: '17 pcs', price: 'P150' },
      { qty: '25 pcs', price: 'P200' },
      { qty: '37 pcs', price: 'P300' },
      { qty: '80 pcs', price: 'P600' },
      { qty: '120 pcs', price: 'P950' }
    ]
  },
  'baked-sushi': {
    type: 'tabs',
    title: 'Baked Sushi',
    tabs: [
      { id: 'solo', label: 'Solo Tub', sub: '(1 to 2 pax)' },
      { id: 'small', label: 'Small Pan', sub: '(3 to 5 pax)' },
      { id: 'medium', label: 'Medium Pan', sub: '(6 to 9 pax)' }
    ],
    items: {
      'solo': [
        { name: 'Kani Sushi Mango', price: 'P150', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Tuna Sushi Mango', price: 'P200', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Kani Tuna Sushi Mango', price: 'P180', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Bacon Spam Sushi Mango', price: 'P180', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Crazy Baked Sushi Mango', price: 'P200', image: '/Images/Baked_Sushi-removebg-preview.png' }
      ],
      'small': [
        { name: 'Kani Sushi Mango', price: 'P280', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Tuna Sushi Mango', price: 'P400', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Kani Tuna Sushi Mango', price: 'P350', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Bacon Spam Sushi Mango', price: 'P350', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Crazy Baked Sushi Mango', price: 'P400', image: '/Images/Baked_Sushi-removebg-preview.png' }
      ],
      'medium': [
        { name: 'Kani Sushi Mango', price: 'P530', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Tuna Sushi Mango', price: 'P730', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Kani Tuna Sushi Mango', price: 'P650', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Bacon Spam Sushi Mango', price: 'P650', image: '/Images/Baked_Sushi-removebg-preview.png' },
        { name: 'Crazy Baked Sushi Mango', price: 'P730', image: '/Images/Baked_Sushi-removebg-preview.png' }
      ]
    }
  },
  'chick-bites': {
    type: 'grid-landing',
    title: 'Chick Bites',
    grid: [
      { name: 'TRIO WINGS', sub: '3pcs Wings w/ Rice', price: 'P99', image: '/Images/3wings.jpg' },
      { name: 'CHICKEN POPPER RICE', sub: '', price: 'P75', image: '/Images/ChickenPop.jpg' },
      { name: 'CHICK N\' FRIES', sub: 'Poppers w/ Fries', prices: [{ label: 'SOLO', value: 'P89' }, { label: 'KADA', value: 'P170' }], image: '/Images/ChicknFries.jpg' },
      { name: 'CHICKEN WINGS', sub: '', info: 'Click for more info', target: 'chicken-wings-detail', image: '/Images/Wings.jpg' },
      { name: 'POPPER PLATER', sub: 'Chicken Popper', prices: [{ label: 'SOLO', value: 'P99' }, { label: 'KADA', value: 'P189' }], image: '/Images/ChickenBites.png' },
      { name: 'CHICK SKIN', sub: '', prices: [{ label: 'SOLO', value: 'P69' }, { label: 'KADA', value: 'P130' }], image: '/Images/Cskin.jpg' }
    ]
  },
  'chicken-wings-detail': {
    type: 'grid-side',
    title: 'Chicken Wings',
    sideTitle: 'FLAVORS',
    sideItems: ['Gravy', 'Garlic Mayo', 'Garlic Parmesan', 'Honey Butter Garlic', 'Honey Spicy'],
    grid: [
      { name: '6 PCS WINGS', price: 'P189', image: '/Images/6wings.jpg' },
      { name: '12 PCS WINGS', price: 'P370', image: '/Images/Wings.jpg' },
      { name: '18 PCS WINGS', price: 'P560', image: '/Images/Wings.jpg' },
      { name: '24 PCS WINGS', price: 'P750', image: '/Images/Wings.jpg' },
      { name: '34 PCS WINGS', price: 'P999', image: '/Images/Wings.jpg' }
    ]
  },
  'chicken-pastil': {
    type: 'grid',
    title: 'Chicken Pastil',
    grid: [
      { name: 'SOLO', sub: '1 Rice', price: 'P35', image: '/Images/Pastil.png' },
      { name: 'DUO', sub: '2 Rice', price: 'P65', image: '/Images/pastildou.jpg' },
      { name: 'TUB', sub: '', price: 'P150', image: '/Images/pastildou.jpg' }
    ]
  },
  'sisig-bagnet': {
    type: 'grid',
    title: 'Sisig Bagnet',
    grid: [
      { name: 'BUDGET MEAL', price: 'P60', image: '/Images/SisigBagnet.png' },
      { name: 'DUO', price: 'P100', image: '/Images/SisigdounBarkada.jpg' },
      { name: 'BARKADA', price: 'P180', image: '/Images/SisigdounBarkada.jpg' },
      { name: 'SISIG BAGNET TOFU', price: 'P130', image: '/Images/sisigBT.jpg' },
      { name: 'SISIG TOFU', price: 'P50', image: '/Images/SisigdounBarkada.jpg' }
    ]
  },
  'takoyaki': {
    type: 'tabs-side',
    title: 'Takoyaki',
    tabs: [
      { id: '4pcs', label: '4 PCS' },
      { id: '8pcs', label: '8 PCS' },
      { id: '12pcs', label: '12 PCS' },
      { id: '16pcs', label: '16 PCS' },
      { id: '24pcs', label: '24 PCS' }
    ],
    items: {
      '4pcs': [
        { name: 'YASAIYAKI', price: 'P55', image: '/Images/YASAIKI.jpg' },
        { name: 'CHIZUYAKI', price: 'P65', image: '/Images/Chizuyaki.jpg' },
        { name: 'OCTOBITS', price: 'P65', image: '/Images/Octo.jpg' },
        { name: 'CHEESY OCTOBITS', price: 'P85', image: '/Images/COcto.jpg' },
        { name: 'CHEESY BACON', price: 'P70', image: '/Images/CBacon.jpg' },
        { name: 'CHEESY CRAB', price: 'P70', image: '/Images/Takoyaki.png' }
      ],
      '8pcs': [
        { name: 'YASAIYAKI', price: 'P100', image: '/Images/YASAIKI.jpg' },
        { name: 'CHIZUYAKI', price: 'P120', image: '/Images/Chizuyaki.jpg' },
        { name: 'OCTOBITS', price: 'P120', image: '/Images/Octo.jpg' },
        { name: 'CHEESY OCTOBITS', price: 'P150', image: '/Images/COcto.jpg' },
        { name: 'CHEESY BACON', price: 'P150', image: '/Images/CBacon.jpg' }, 
        { name: 'CHEESY CRAB', price: 'P140', image: '/Images/Takoyaki.png' }
      ],
      '12pcs': [
        { name: 'YASAIYAKI', price: 'P140', image: '/Images/YASAIKI.jpg' },
        { name: 'CHIZUYAKI', price: 'P180', image: '/Images/Chizuyaki.jpg' },
        { name: 'OCTOBITS', price: 'P180', image: '/Images/Octo.jpg' },
        { name: 'CHEESY OCTOBITS', price: 'P200', image: '/Images/COcto.jpg' },
        { name: 'CHEESY BACON', price: 'P190', image: '/Images/CBacon.jpg' },
        { name: 'CHEESY CRAB', price: 'P190', image: '/Images/Takoyaki.png' }
      ],
      '16pcs': [
        { name: 'YASAIYAKI', price: 'P180', image: '/Images/YASAIKI.jpg' },
        { name: 'CHIZUYAKI', price: 'P230', image: '/Images/Chizuyaki.jpg' },
        { name: 'OCTOBITS', price: 'P230', image: '/Images/Octo.jpg' },
        { name: 'CHEESY OCTOBITS', price: 'P270', image: '/Images/COcto.jpg' },
        { name: 'CHEESY BACON', price: 'P250', image: '/Images/CBacon.jpg' },
        { name: 'CHEESY CRAB', price: 'P250', image: '/Images/Takoyaki.png' }
      ],
      '24pcs': [
        { name: 'YASAIYAKI', price: 'P270', image: '/Images/YASAIKI.jpg' },
        { name: 'CHIZUYAKI', price: 'P350', image: '/Images/Chizuyaki.jpg' },
        { name: 'OCTOBITS', price: 'P350', image: '/Images/Octo.jpg' },
        { name: 'CHEESY OCTOBITS', price: 'P380', image: '/Images/COcto.jpg' },
        { name: 'CHEESY BACON', price: 'P370', image: '/Images/CBacon.jpg' },
        { name: 'CHEESY CRAB', price: 'P370', image: '/Images/Takoyaki.png' }
      ]
    },
    sideTitle: 'EXTRA ADD ONS:',
    sideItems: {
      '4pcs': [
        { name: 'Tako Sauce', price: 'P10' },
        { name: 'Kwepie Mayo', price: 'P10' },
        { name: 'Bonito / Porkfloss', price: 'P10' },
        { name: 'Cheese', price: 'P10' }
      ],
      '8pcs': [
        { name: 'Tako Sauce', price: 'P30' },
        { name: 'Kwepie Mayo', price: 'P30' },
        { name: 'Bonito / Porkfloss', price: 'P30' },
        { name: 'Cheese', price: 'P30' }
      ],
      '12pcs': [
        { name: 'Tako Sauce', price: 'P40' },
        { name: 'Kwepie Mayo', price: 'P40' },
        { name: 'Bonito / Porkfloss', price: 'P40' },
        { name: 'Cheese', price: 'P40' }
      ],
      '16pcs': [
        { name: 'Tako Sauce', price: 'P50' },
        { name: 'Kwepie Mayo', price: 'P50' },
        { name: 'Bonito / Porkfloss', price: 'P50' },
        { name: 'Cheese', price: 'P50' }
      ],
      '24pcs': [
        { name: 'Tako Sauce', price: 'P70' },
        { name: 'Kwepie Mayo', price: 'P70' },
        { name: 'Bonito / Porkfloss', price: 'P70' },
        { name: 'Cheese', price: 'P70' }
      ]
    }
  },
  'party-box': {
    type: 'grid',
    title: 'Party Box',
    grid: [
      { 
        name: '58 PCS', 
        details: ['Chizuyaki', 'Cheesy Octobits', 'Cheesy Crab', 'Cheesy Bacon'],
        price: 'P850', 
        image: '/Images/PartyBox.png' 
      }
    ]
  },
  'siomai': {
    type: 'grid',
    title: 'Siomai',
    grid: [
      { name: 'REGULAR SIOMAI', sub: '4 Pcs', price: 'P25', image: '/Images/regularsiomai.png' },
      { name: 'BIG SIOMAI', sub: '2 Pcs', price: 'P25', image: '/Images/Siomai.png' },
      { name: 'REGULAR SIOMAI', sub: '4 Pcs W/ Rice', price: 'P40', image: '/Images/regularsiomai.png' },
      { name: 'BIG SIOMAI', sub: '3 Pcs w/ Rice', price: 'P55', image: '/Images/Siomai.png' }
    ]
  },
  'shawarma-rice': {
    type: 'grid',
    title: 'Shawarma Rice',
    grid: [
      { name: 'SOLO', price: 'P65', image: '/Images/soloShawarma.jpg' },
      { name: 'DUO', price: 'P100', image: '/Images/ShawarmaRice.png' }
    ]
  },
  'others': {
    type: 'grid',
    title: 'Others',
    grid: [
      { name: 'CHEESE STICKS', sub: '8 Pcs', price: 'P25', image: '/Images/Others.png' },
      { name: 'FRIES', prices: [{ label: 'Small', value: 'P30' }, { label: 'Medium', value: 'P55' }], image: '/Images/Fries.jpg' },
      { name: 'RED ICED TEA', prices: [{ label: '1LT', value: 'P60' }, { label: '16oz', value: 'P30' }], image: '/Images/redjuice.png' }
    ]
  }
};

const menuItems = [
  { id: 'baked-scallops', label: 'Baked Scallops', icon: '/Images/Baked_Scalops-removebg-preview.png' },
  { id: 'baked-sushi', label: 'Baked Sushi', icon: '/Images/Baked_Sushi-removebg-preview.png' },
  { id: 'chick-bites', label: 'Chick Bites', icon: '/Images/ChickenBites.png' },
  { id: 'chicken-pastil', label: 'Chicken Pastil', icon: '/Images/Pastil.png' },
  { id: 'sisig-bagnet', label: 'Sisig Bagnet', icon: '/Images/SisigBagnet.png' },
  { id: 'takoyaki', label: 'Takoyaki', icon: '/Images/Takoyaki.png' },
  { id: 'party-box', label: 'Party Box', icon: '/Images/PartyBox.png' },
  { id: 'siomai', label: 'Siomai', icon: '/Images/Siomai.png' },
  { id: 'shawarma-rice', label: 'Shawarma Rice', icon: '/Images/ShawarmaRice.png' },
  { id: 'others', label: 'Others', icon: '/Images/Others.png' }
];

function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [activeTab, setActiveTab] = useState('solo');
  const [navHistory, setNavHistory] = useState([]);

  const handleShowDetail = (id) => {
    if (selectedId) {
      setNavHistory([...navHistory, selectedId]);
    } else {
      setNavHistory([]);
    }
    setSelectedId(id);
    if (id === 'takoyaki') setActiveTab('4pcs');
    else setActiveTab('solo');
  };

  const handleHideDetail = () => {
    setSelectedId(null);
    setNavHistory([]);
  };

  const handleGoBack = () => {
    if (navHistory.length > 0) {
      const prevId = navHistory[navHistory.length - 1];
      const newHistory = navHistory.slice(0, -1);
      setSelectedId(prevId);
      setNavHistory(newHistory);
    } else {
      handleHideDetail();
    }
  };

  const selectedData = selectedId ? menuData[selectedId] : null;

  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-logo">
          <img src="/Images/JJFWhite-removebg-preview.png" alt="Jurie's Logo" />
        </div>
        <div className="sidebar-menu-title" onClick={handleHideDetail}>Menu</div>
        <div className="sidebar-items">
          {menuItems.map((item) => (
            <div 
              key={item.id} 
              className={`sidebar-item ${selectedId === item.id ? 'active' : ''}`}
              onClick={() => handleShowDetail(item.id)}
            >
              <div className="item-icon">
                <img src={item.icon} alt="" />
              </div>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </aside>

      <div className="main-content">
        {!selectedId ? (
          <>
            <header className="header">
              <div className="header-logo-right">
                <img src="/Images/JJFWhite-removebg-preview.png" alt="Jurie's Logo" />
              </div>
              <p className="welcome-text">Welcome to</p>
              <h1 className="main-title">Jurie's Japanese Food</h1>
              <div className="sub-info">
                EVERYDAY OPEN (3PM TO 10PM)<br />
                📍 BFRV LAS PIÑAS and MALAGASANG 2C IMUS CITY, CAVITE.
              </div>
              <div className="contact-bar">
                <div className="contact-item">
                  <i className="fas fa-phone"></i>
                  <span>09954742308</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <span>juliresjapanesefood2020@gmail.com</span>
                </div>
                <div className="contact-item">
                  <i className="fab fa-facebook"></i>
                  <span>Jurie's Japanese Food</span>
                </div>
              </div>
            </header>

            <main className="menu-section">
              <div className="menu-header">
                <h2>Menu</h2>
              </div>
              <div className="menu-grid">
                {menuItems.map((item) => (
                  <div key={item.id} className="menu-card" onClick={() => handleShowDetail(item.id)}>
                    <div className="card-image-box">
                      <img src={item.icon} alt={item.label} />
                    </div>
                    <div className="card-title">{item.label}</div>
                  </div>
                ))}
              </div>
            </main>
          </>
        ) : (
          <div className="detail-view">
            <div className="detail-header">
              <h2>{selectedData.title}</h2>
            </div>
            
            <div className="detail-content-wrapper">
              {selectedData.type === 'tabs' ? (
                <>
                  <div className="tabs-container">
                    {selectedData.tabs.map((tab) => (
                      <button 
                        key={tab.id} 
                        className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                      >
                        <span className="tab-label">{tab.label}</span>
                        <span className="tab-sub">{tab.sub}</span>
                      </button>
                    ))}
                  </div>
                  <div className="tab-content-grid">
                    {selectedData.items[activeTab]?.map((item, index) => (
                      <div key={index} className="sushi-card">
                        <img src={item.image} alt={item.name} />
                        <div className="sushi-info">
                          <span className="sushi-name">{item.name}</span>
                          <span className="sushi-price">{item.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : selectedData.type === 'tabs-side' ? (
                <div className="detail-with-side-panel">
                  <div className="main-detail-area">
                    <div className="tabs-container">
                      {selectedData.tabs.map((tab) => (
                        <button 
                          key={tab.id} 
                          className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                          onClick={() => setActiveTab(tab.id)}
                          style={{ minWidth: '120px' }}
                        >
                          <span className="tab-label">{tab.label}</span>
                        </button>
                      ))}
                    </div>
                    <div className="tab-content-grid">
                      {selectedData.items[activeTab]?.map((item, index) => (
                        <div key={index} className="sushi-card">
                          <img src={item.image} alt={item.name} />
                          <div className="sushi-info">
                            <span className="sushi-name">{item.name}</span>
                            <span className="sushi-price">{item.price}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="side-panel">
                    <div className="side-panel-header">{selectedData.sideTitle}</div>
                    <div className="addons-grid">
                      {(selectedData.sideItems[activeTab] || selectedData.sideItems).map((item, index) => (
                        <div key={index} className="addon-card">
                          <span className="addon-name">{item.name}</span>
                          <span className="addon-price">{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : selectedData.type === 'grid-side' ? (
                <div className="detail-with-side-panel">
                  <div className="main-detail-area">
                    <div className="tab-content-grid">
                      {selectedData.grid.map((item, index) => (
                        <div key={index} className="sushi-card">
                          <img src={item.image} alt={item.name} />
                          <div className="sushi-info">
                            <span className="sushi-name">{item.name}</span>
                            <span className="sushi-price">{item.price}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="side-panel">
                    <div className="side-panel-header">{selectedData.sideTitle}</div>
                    <div className="side-panel-items">
                      {selectedData.sideItems.map((item, index) => (
                        <button key={index} className="side-panel-btn">{item}</button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : selectedData.type === 'grid-landing' ? (
                <div className="tab-content-grid">
                  {selectedData.grid.map((item, index) => (
                    <div 
                      key={index} 
                      className="sushi-card" 
                      onClick={() => item.target && handleShowDetail(item.target)}
                      style={{ cursor: item.target ? 'pointer' : 'default' }}
                    >
                      <img src={item.image} alt={item.name} />
                      <div className="sushi-info">
                        <div className="sushi-name-container">
                          <div className="sushi-name">{item.name}</div>
                          {item.sub && <div className="sushi-subtext">{item.sub}</div>}
                        </div>
                        <div className="sushi-price-container">
                          {item.price && <span className="sushi-price">{item.price}</span>}
                          {item.prices && (
                            <>
                              {item.prices.map((p, idx) => (
                                <div key={idx} className="sushi-price" style={{ fontSize: '12px' }}>
                                  <span style={{ fontSize: '10px', marginRight: '3px', opacity: 0.8 }}>{p.label}</span>
                                  {p.value}
                                </div>
                              ))}
                            </>
                          )}
                          {item.info && (
                            <div className="sushi-price" style={{ fontSize: '10px', padding: '4px 10px' }}>
                              {item.info}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : selectedData.type === 'grid' ? (
                <div className={`tab-content-grid ${selectedId === 'party-box' ? 'left-aligned' : ''}`}>
                  {selectedData.grid.map((item, index) => (
                    <div 
                      key={index} 
                      className={`sushi-card ${selectedId === 'party-box' ? 'large-item' : ''}`}
                    >
                      <img src={item.image} alt={item.name} />
                      <div className="sushi-info">
                        <div className="sushi-name-container">
                          <div className="sushi-name">{item.name}</div>
                          {item.sub && <div className="sushi-subtext">{item.sub}</div>}
                          {item.details && (
                            <div className="sushi-details-list" style={{ marginTop: '5px' }}>
                              {item.details.map((detail, dIdx) => (
                                <div key={dIdx} style={{ fontSize: '10px', opacity: 0.8 }}>{detail}</div>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="sushi-price-container">
                          {item.price && <span className="sushi-price">{item.price}</span>}
                          {item.prices && (
                            <>
                              {item.prices.map((p, idx) => (
                                <div key={idx} className="sushi-price" style={{ fontSize: '12px' }}>
                                  <span style={{ fontSize: '10px', marginRight: '3px', opacity: 0.8 }}>{p.label}</span>
                                  {p.value}
                                </div>
                              ))}
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="detail-content">
                  <div className="detail-image-card">
                    <img src={selectedData.image} alt={selectedData.title} />
                    <h3>{selectedData.subtitle}</h3>
                  </div>
                  <div className="pricelist-card">
                    <div className="pricelist-badge">PRICELIST</div>
                    <div className="pricelist-items">
                      {selectedData.pricelist.map((item, index) => (
                        <div key={index} className="pricelist-row">
                          <span>{item.qty}</span>
                          <span>{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              
              <div style={{ textAlign: 'center' }}>
                <button className="back-btn" onClick={handleGoBack}>Back</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default App
