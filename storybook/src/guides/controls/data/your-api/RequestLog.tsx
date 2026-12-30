import React from 'react'
import { ITheme, mergeStyleSets, Text } from '@fluentui/react'
import { Card, useTheme } from '@talxis/frontend'
import { IApiRequest, onRequest } from './api'

const getStyles = (theme: ITheme) => mergeStyleSets({
    line: {
        fontFamily: 'Consolas, Menlo, monospace',
        overflowWrap: 'anywhere',
        ':first-child': {
            color: theme.palette.themePrimary,
            fontWeight: 600,
        },
    },
})

export const RequestLog = () => {
    const [requests, setRequests] = React.useState<IApiRequest[]>([])
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])

    React.useEffect(() => onRequest(request => setRequests(current => [request, ...current])), [])

    return <Card.Root height='380px'>
        <Card.Header>
            <Card.Header.Start><Card.Title>Requests to your API, newest first</Card.Title></Card.Header.Start>
        </Card.Header>
        <Card.Body>
            {requests.map(({ id, method, path, body }) => <Text key={id} block className={styles.line}>{method} {path} {body}</Text>)}
        </Card.Body>
    </Card.Root>
}
