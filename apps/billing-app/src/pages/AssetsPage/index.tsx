import { useState, useEffect } from "react";
import { Table, Button, Modal, Form, message, Space, Tag, Tabs } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { getAssetModalTabs } from "../AssetsTabs";

type Asset = {
  id: number;
  asset_id: string;
  name: string;
  asset_type: string;
  category: string;
  brand: string;
  model: string;
  processor?: string;
  ram?: string;
  storage?: string;
  serial_number: string;
  charger_number?: string;
  condition: string;
};

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState("register");

  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = () => {
    setLoading(true);
    // Dummy assets matching screenshot columns
    setTimeout(() => {
      setAssets([
        {
          id: 1,
          asset_id: "Fs-Ast-34",
          name: "Apple-M5 Pro-HDHD3JFJ",
          asset_type: "Owned",
          category: "Laptop",
          brand: "Apple",
          model: "Pro",
          condition: "Good",
          serial_number: "SN001-A1",
        },
        {
          id: 2,
          asset_id: "Fs-Ast-33",
          name: "Logitech-Logitech Z2-738479849",
          asset_type: "Rental",
          category: "Headphone",
          brand: "Logitech",
          model: "Z2",
          condition: "Excellent",
          serial_number: "SN002-H1",
        },
        {
          id: 3,
          asset_id: "Fs-Ast-32",
          name: "HP-HP16-Test123xyz",
          asset_type: "Rental",
          category: "Laptop",
          brand: "HP",
          model: "Elite",
          condition: "Fair",
          serial_number: "SN003-L2",
        },
        {
          id: 4,
          asset_id: "Fs-Ast-31",
          name: "Apple-Macbook Pro 14inch-Test123xyz",
          asset_type: "Owned",
          category: "Laptop",
          brand: "Apple",
          model: "Pro",
          condition: "New",
          serial_number: "SN004-MB1",
        },
      ]);
      setLoading(false);
    }, 500);
  };

  const handleSubmit = (values: any) => {
    const newAsset: Asset = {
      id: editingAsset ? editingAsset.id : Date.now(),
      asset_id: values.asset_id || `Fs-Ast-${assets.length + 1}`,
      name: values.name,
      asset_type: values.asset_type,
      category: values.category,
      brand: values.brand,
      model: values.model,
      processor: values.processor,
      ram: values.ram,
      storage: values.storage,
      serial_number: values.serial_number,
      charger_number: values.charger_number,
      condition: values.condition,
    };

    if (editingAsset) {
      setAssets((prev) =>
        prev.map((a) => (a.id === editingAsset.id ? newAsset : a))
      );
      message.success("Asset updated!");
    } else {
      setAssets((prev) => [newAsset, ...prev]);
      message.success("Asset added!");
    }

    setIsModalOpen(false);
    form.resetFields();
    setEditingAsset(null);
    setActiveTab("register");
  };

  const handleEdit = (asset: Asset) => {
    setEditingAsset(asset);
    form.setFieldsValue({ ...asset });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    setAssets((prev) => prev.filter((a) => a.id !== id));
    message.success("Asset deleted!");
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    form.resetFields();
    setEditingAsset(null);
    setActiveTab("register");
  };

  const columns = [
    {
      title: "Asset Id",
      dataIndex: "asset_id",
      key: "asset_id",
    },
    {
      title: "Asset Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Asset Type",
      dataIndex: "asset_type",
      key: "asset_type",
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      render: (cat: string) => <Tag color="blue">{cat}</Tag>,
    },
    {
      title: "Brand",
      dataIndex: "brand",
      key: "brand",
    },
    {
      title: "Model",
      dataIndex: "model",
      key: "model",
    },
    {
      title: "Condition",
      dataIndex: "condition",
      key: "condition",
      render: (cond: string) => (
        <Tag color={cond === "New" ? "green" : "purple"}>{cond}</Tag>
      ),
    },
    {
      title: "Serial Number",
      dataIndex: "serial_number",
      key: "serial_number",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: Asset) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          />
          <Button
            type="link"
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div
        style={{
          marginBottom: 16,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Assets</h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsModalOpen(true)}
        >
          Add Asset
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={assets}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title=""
        open={isModalOpen}
        onCancel={handleModalClose}
        footer={null}
        width={700}
      >
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={getAssetModalTabs(
            form,
            handleSubmit,
            handleModalClose,
            editingAsset
          )}
        />
      </Modal>
    </div>
  );
}
