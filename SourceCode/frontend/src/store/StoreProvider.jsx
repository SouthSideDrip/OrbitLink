import {
    useContext,
    useEffect,
    useRef,
    useState
} from 'react'

import {
    Alert,
    Button,
    Dialog,
    DialogContent,
    DialogTitle,
    MenuItem,
    Tab,
    Tabs,
    TextField
} from '@mui/material'

import {
    ThemeProvider,
    createTheme
} from '@mui/material/styles'

import { StoreContext } from './StoreContext.js'
import { AuthContext } from '../context/AuthContext.js'

import './Store.css'

const API = 'http://localhost:8080/api'

const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#91ceff'
        },
        background: {
            paper: '#091525'
        }
    },

    shape: {
        borderRadius: 14
    },

    typography: {
        fontFamily: 'Arial, sans-serif',
        button: {
            textTransform: 'none'
        }
    }
})

const images = [
   's-band',
    'x-band',
    'telemetry',
    'ground-station',
    'uhf-band',
    'ka-band',
    'l-band',
    'ku-band',
    'satellite-tracking',
    'remote-sensing'
]

const money = (value) => {
    return '$' + Number(value).toFixed(2)
}

const tabs = [
    'Cart',
    'Orders',
    'Questions',
    'Add service',
    'Stock',
    'Inbox'
]

const paths = {
    Orders: '/orders',
    Questions: '/questions',
    Inbox: '/admin/questions'
}

async function request(
    user,
    path,
    body,
    method =  body ? 'POST' : 'GET'
) {

    const headers = {}

    if (user) {

        const token = await user.getIdToken()

        headers.Authorization = `Bearer ${token}`
    }

    if (body) {
        headers['Content-Type'] = 'application/json'
    }

    const response = await fetch(API + path, {
        headers,
        method,
        body: body ? JSON.stringify(body) : undefined
    })

    const raw = await response.text()

    let result = null

    try {

        if (raw) {
            result = JSON.parse(raw)
        }

    } catch {

        throw new Error('Unexpected API response.')
    }

    if (!response.ok) {

        throw new Error(
            result?.message ||
            `Request failed (${response.status})`
        )
    }

    return result
}

export default function StoreProvider({ children }) {

    const {
        user,
        profile,
        loading
    } = useContext(AuthContext)

    const [cart, setCart] = useState([])
    const [page, setPage] = useState('')
    const [data, setData] = useState(null)

    const [error, setError] = useState('')
    const [notice, setNotice] = useState('')
    const [busy, setBusy] = useState(false)

    const [revision, setRevision] = useState(0)

    const lock = useRef(false)
    const owner = useRef(null)

    const admin = profile?.role === 'ADMIN'

    const ready = Boolean(
        user && profile && !loading
    )

    const count = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    )

    const total = cart.reduce(
        (sum, item) =>
            sum + Math.round(item.price * 100) * item.quantity,
        0
    )

    const visibleTabs = ready
        ? tabs.slice(0, admin ? 6 : 3)
        : ['Cart']

    function open(next = 'Cart') {

        if (lock.current) return

        setError('')
        setNotice('')
        setData(null)
        setPage(next)
    }

    useEffect(() => {

        if (loading) return

        const uid = user?.uid || null

        const changed =
            owner.current &&
            owner.current !== uid

        owner.current = uid

        if (changed) {

            Promise.resolve().then(() => {
                setCart([])
                setPage('')
                setData(null)
            })
        }

    }, [user, loading])

    useEffect(() => {

        if (!page) return

        if (page !== 'Cart' && !ready) return

        let active = true

        const load = async () => {

            try {

                const catalog = await request(
                    null,
                    '/services'
                )

                const rows = paths[page]
                    ? await request(
                        user,
                        '/store' + paths[page]
                    )
                    : []

                if (!active) return

                setData({
                    catalog,
                    rows
                })

                if (page === 'Cart') {

                    setCart(previous =>
                        previous.map(row => {

                            const item = catalog.find(
                                service => service.id === row.id
                            )

                            return item
                                ? {
                                    ...item,
                                    quantity: row.quantity
                                }
                                : {
                                    ...row,
                                    stock: 0
                                }
                        })
                    )
                }

            } catch (err) {

                if (active) {
                    setError(err.message)
                }
            }
        }

        load()

        return () => {
            active = false
        }

    }, [page, ready, user, revision])

    function add(service) {

        setCart(previous => {

            const existing = previous.find(
                item => item.id === service.id
            )

            if (!existing) {

                return [
                    ...previous,
                    {
                        ...service,
                        quantity: 1
                    }
                ]
            }

            return previous.map(item =>

                item.id === service.id

                    ? {
                        ...item,
                        quantity: Math.min(
                            item.quantity + 1,
                            service.stock
                        )
                    }

                    : item
            )
        })

        open('Cart')
    }

    function quantity(id, value) {

        setCart(previous =>
            previous
                .map(item =>
                    item.id === id
                        ? {
                            ...item,
                            quantity: value
                        }
                        : item
                )
                .filter(item => item.quantity > 0)
        )
    }

    async function save(
        path,
        body,
        message,
        method
    ) {

        if (lock.current || !ready) return

        lock.current = true

        setBusy(true)
        setNotice('')
        setError('')

        try {

            const result = await request(
                user,
                '/store' + path,
                body,
                method
            )

            if (path === '/orders') {

                setCart([])
                setPage('Orders')

                setNotice(
                    `Order #${result.id} confirmed · ${money(result.total)}`
                )

            } else {

                setNotice(message)
            }

            setData(null)

            setRevision(previous => previous + 1)

        } catch (err) {

            setError(
                err.message +
                (
                    path === '/orders'
                        ? ' Check Orders before retrying.'
                        : ''
                )
            )

        } finally {

            lock.current = false

            setBusy(false)
        }
    }

    function form(event, action) {

    event.preventDefault()

    const values = Object.fromEntries(
        new FormData(event.currentTarget)
    )

    action(values)
}



    const history = new Map()

    if (page === 'Orders') {

        for (const row of data?.rows || []) {

            if (!history.has(row.id)) {
                history.set(row.id, [])
            }

            history.get(row.id).push(row)
        }
    }

    return (

        <StoreContext.Provider
            value={{
                add,
                open,
                count,
                revision
            }}
        >

            {children}

            <ThemeProvider theme={theme}>

                <Dialog
                    fullWidth
                    maxWidth="sm"
                    open={Boolean(page)}
                    onClose={() => open('')}
                    aria-labelledby="store-heading"
                    className="store-dialog"
                >

                    <DialogTitle
                        id="store-heading"
                        className="store-row"
                    >

                        {admin
                            ? 'OrbitLink · Admin'
                            : 'OrbitLink'}

                        <Button
                            disabled={busy}
                            onClick={() => open('')}
                        >
                            Close
                        </Button>

                    </DialogTitle>

                    <Tabs
                        value={
                            visibleTabs.includes(page)
                                ? page
                                : false
                        }
                        variant="scrollable"
                        scrollButtons="auto"
                        allowScrollButtonsMobile
                        onChange={(_, value) => open(value)}
                    >

                        {visibleTabs.map(tab => (

                            <Tab
                                key={tab}
                                label={tab}
                                value={tab}
                                disabled={busy}
                            />

                        ))}

                    </Tabs>

                    <DialogContent dividers>

                        <div className="store-stack">

                            {notice && (

                                <Alert severity="success">
                                    {notice}
                                </Alert>

                            )}

                            {error && (

                                <Alert
                                    severity="error"
                                    action={
                                        <Button
                                            color="inherit"
                                            onClick={() => {
                                                setError('')
                                                setData(null)
                                                setRevision(r => r + 1)
                                            }}
                                        >
                                            Refresh
                                        </Button>
                                    }
                                >
                                    {error}
                                </Alert>

                            )}

                            {!data && !error && (
                                <p>Loading...</p>
                            )}

                            {/* SHOPPING CART */}

                            {data && page === 'Cart' && (

                                <>
                                    {!count && (
                                        <p>Your cart is empty.</p>
                                    )}

                                    {cart.map(service => (

                                        <div
                                            className="store-box"
                                            key={service.id}
                                        >

                                            <strong>
                                                {service.name}
                                            </strong>

                                            <div className="store-row">

                                                <span>
                                                    {money(service.price)} each
                                                </span>

                                                <span>

                                                    <Button
                                                        disabled={busy}
                                                        aria-label="Decrease quantity"
                                                        onClick={() =>
                                                            quantity(
                                                                service.id,
                                                                service.quantity - 1
                                                            )
                                                        }
                                                    >
                                                        −
                                                    </Button>

                                                    {service.quantity}

                                                    <Button
                                                        aria-label="Increase quantity"
                                                        disabled={
                                                            busy ||
                                                            service.quantity >= service.stock
                                                        }
                                                        onClick={() =>
                                                            quantity(
                                                                service.id,
                                                                service.quantity + 1
                                                            )
                                                        }
                                                    >
                                                        +
                                                    </Button>

                                                </span>

                                                <Button
                                                    color="error"
                                                    disabled={busy}
                                                    onClick={() =>
                                                        quantity(service.id, 0)
                                                    }
                                                >
                                                    Remove
                                                </Button>

                                            </div>

                                            {service.quantity > service.stock && (

                                                <Alert severity="warning">
                                                    Only {service.stock} available.
                                                </Alert>

                                            )}

                                        </div>

                                    ))}

                                    <strong className="store-total">
                                        Total {money(total / 100)}
                                    </strong>

                                    {!ready && (

                                        <p>
                                            {loading
                                                ? 'Checking your account...'
                                                : user
                                                    ? 'Please retry profile synchronization.'
                                                    : 'Sign in to place your order.'}
                                        </p>

                                    )}

                                    <Button
                                        variant="contained"
                                        disabled={
                                            !ready ||
                                            busy ||
                                            !count ||
                                            cart.some(
                                                item => item.quantity > item.stock
                                            )
                                        }
                                        onClick={() =>

                                            save('/orders', {

                                                items: cart.map(item => ({

                                                    serviceId: item.id,
                                                    quantity: item.quantity

                                                }))

                                            })
                                        }
                                    >

                                        {busy
                                            ? 'Placing order...'
                                            : 'Confirm Order'}

                                    </Button>

                                    <small>
                                        Demo checkout · No real payment.
                                    </small>

                                </>

                            )}

                            {/* ORDER HISTORY */}

                            {ready && data && page === 'Orders' && (

                                <>

                                    {!history.size && (
                                        <p>No orders yet.</p>
                                    )}

                                    {[...history].map(([id, lines]) => (

                                        <div
                                            className="store-box"
                                            key={id}
                                        >

                                            <div className="store-row">

                                                <strong>
                                                    Order #{id}
                                                </strong>

                                                <strong>
                                                    {money(lines[0].total_price)}
                                                </strong>

                                            </div>

                                            <small>
                                                {new Date(
                                                    lines[0].purchased
                                                        .replace(' ', 'T')
                                                        .replace(/([+-]\d{2})$/, '$1:00')
                                                        .replace(/(\.\d{3})\d+/, '$1')
                                                    ).toLocaleString('en-GB', {
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                    timeZone: 'Europe/Istanbul'
                                                })}

                                            </small>

                                            {lines.map((item, index) => (

                                                <p key={index}>

                                                    {item.name}
                                                    {' · '}
                                                    {item.quantity}
                                                    {' × '}
                                                    {money(item.unit_price)}

                                                </p>

                                            ))}

                                        </div>

                                    ))}

                                </>

                            )}

                            {/* USER QUESTIONS */}

                            {ready &&
                                data &&
                                page === 'Questions' &&
                                data.catalog.length > 0 && (

                                    <form
                                        className="store-stack"
                                        onSubmit={event => form(event, values =>

                                            save(
                                                '/questions/' + values.service,
                                                {
                                                    text: values.text
                                                },
                                                'Question sent successfully.'
                                            )
                                        )}
                                    >

                                        <TextField
                                            select
                                            label="Service"
                                            name="service"
                                            defaultValue={data.catalog[0].id}
                                        >

                                            {data.catalog.map(service => (

                                                <MenuItem
                                                    key={service.id}
                                                    value={service.id}
                                                >
                                                    {service.name}
                                                </MenuItem>

                                            ))}

                                        </TextField>

                                        <TextField
                                            multiline
                                            required
                                            name="text"
                                            label="Your question"
                                            minRows={3}
                                        />

                                        <Button
                                            type="submit"
                                            variant="contained"
                                            disabled={busy}
                                        >
                                            Ask a Question
                                        </Button>

                                    </form>

                                )}

                            {/* QUESTIONS AND ANSWERS */}

                            {ready &&
                                data &&
                                (
                                    page === 'Questions' ||
                                    (admin && page === 'Inbox')
                                ) && (

                                    <>

                                        {!data.rows.length && (
                                            <p>No messages yet.</p>
                                        )}

                                        {data.rows.map(question => (

                                            <div
                                                className="store-box"
                                                key={question.id}
                                            >

                                                <strong>
                                                    {question.name}
                                                    {' · #'}
                                                    {question.id}
                                                </strong>

                                                <p>{question.question}</p>

                                                {question.answer ? (

                                                    <p>
                                                        Reply · {question.answer}
                                                    </p>

                                                ) : page === 'Inbox' ? (

                                                    <form
                                                        className="store-stack"
                                                        onSubmit={event => form(event, values =>

                                                            save(
                                                                '/admin/questions/' +
                                                                question.id,
                                                                {
                                                                    text: values.text
                                                                },
                                                                'Answer saved.'
                                                            )
                                                        )}
                                                    >

                                                        <TextField
                                                            required
                                                            name="text"
                                                            label="Your answer"
                                                            multiline
                                                            minRows={2}
                                                        />

                                                        <Button
                                                            type="submit"
                                                            disabled={busy}
                                                        >
                                                            Send Reply
                                                        </Button>

                                                    </form>

                                                ) : (

                                                    <small>
                                                        Awaiting reply
                                                    </small>

                                                )}

                                            </div>

                                        ))}

                                    </>

                                )}

                            {/* ADMIN ADD SERVICE */}

                            {admin &&
                                data &&
                                page === 'Add service' && (

                                    <form
                                        className="store-stack"
                                        onSubmit={event => form(event, values =>

                                            save(
                                                '/admin/services',
                                                {
                                                    ...values,
                                                    price: Number(values.price),
                                                    stock: Number(values.stock),
                                                    durationMinutes: Number(
                                                        values.durationMinutes
                                                    )
                                                },
                                                'Service added successfully.'
                                            )
                                        )}
                                    >

                                        <TextField
                                            required
                                            name="name"
                                            label="Service name"
                                        />

                                        <TextField
                                            required
                                            multiline
                                            name="description"
                                            label="Description"
                                            minRows={3}
                                        />

                                        <TextField
                                            required
                                            name="price"
                                            label="Price ($)"
                                            type="number"
                                            slotProps={{
                                                htmlInput: {
                                                    min: 0.01,
                                                    step: 0.01
                                                }
                                            }}
                                        />

                                        <TextField
                                            required
                                            name="stock"
                                            label="Stock"
                                            type="number"
                                            slotProps={{
                                                htmlInput: {
                                                    min: 0
                                                }
                                            }}
                                        />

                                        <TextField
                                            required
                                            name="durationMinutes"
                                            label="Duration (minutes)"
                                            type="number"
                                            slotProps={{
                                                htmlInput: {
                                                    min: 1
                                                }
                                            }}
                                        />

                                        <TextField
                                            name="frequencyBand"
                                            label="Frequency band (optional)"
                                        />

                                        <TextField
                                            select
                                            name="imageUrl"
                                            label="Service image"
                                            defaultValue="/images/s-band.jpg"
                                        >

                                            {images.map(image => (

                                                <MenuItem
                                                    key={image}
                                                    value={`/images/${image}.jpg`}
                                                >
                                                    {image}
                                                </MenuItem>

                                            ))}

                                        </TextField>

                                        <Button
                                            type="submit"
                                            disabled={busy}
                                            variant="contained"
                                        >
                                            Add Service
                                        </Button>

                                    </form>

                                )}

                            {/* ADMIN STOCK MANAGEMENT */}

                            {admin &&
                                data &&
                                page === 'Stock' &&

                                data.catalog.map(service => (

                                    <form
                                        key={service.id}
                                        className="store-box"
                                        onSubmit={event => form(event, values =>

                                            save(
                                                '/admin/stock/' + service.id,
                                                {
                                                    stock: Number(values.stock),
                                                    previous: service.stock
                                                },
                                                'Stock updated successfully.',
                                                'PUT'
                                            )
                                        )}
                                    >

                                        <strong>
                                            {service.name}
                                        </strong>

                                        <div className="store-row">

                                            <TextField
                                                required
                                                size="small"
                                                name="stock"
                                                type="number"
                                                label="Stock"
                                                defaultValue={service.stock}
                                                slotProps={{
                                                    htmlInput: {
                                                        min: 0
                                                    }
                                                }}
                                            />

                                            <Button
                                                disabled={busy}
                                                type="submit"
                                            >
                                                Update
                                            </Button>
                                            <Button
                                                color="error"
                                                variant="outlined"
                                                disabled={busy}
                                                type="button"
                                                onClick={() => {

                                                    const confirmed = window.confirm(
                                                        `Are you sure you want to remove ${service.name}?`
                                                    )

                                                    if (!confirmed) return

                                                    save(
                                                        '/admin/services/' + service.id,
                                                        undefined,
                                                        'Service removed successfully.',
                                                        'DELETE'
                                                    )
                                                }}
                                            >
                                                Remove
                                            </Button>

                                        </div>

                                    </form>

                                ))
                            }

                        </div>

                    </DialogContent>

                </Dialog>

            </ThemeProvider>

        </StoreContext.Provider>
    )
}