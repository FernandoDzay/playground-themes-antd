import { useNavigate } from 'react-router';
import { Button, Result } from 'antd';

export function NotFoundPage() {
    const navigate = useNavigate();
    return (
        <Result
            status="404"
            title="Página no encontrada"
            subTitle="La dirección que buscas no existe."
            extra={
                <Button type="primary" onClick={() => navigate('/')}>
                    Ir al resumen
                </Button>
            }
        />
    );
}
